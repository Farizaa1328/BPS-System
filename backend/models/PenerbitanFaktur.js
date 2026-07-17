const { DataTypes, Op } = require('sequelize');
const db = require('../config/db');

const PenerbitanFaktur = db.define('PenerbitanFaktur', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    tanggal_terbit: DataTypes.DATEONLY,
    customer: DataTypes.STRING,
    no_faktur: DataTypes.STRING,
    item: DataTypes.STRING,
    no_po: DataTypes.STRING,
    qty: DataTypes.INTEGER,
    harga: DataTypes.DOUBLE,
    total: DataTypes.DOUBLE,
    tanggal_bayar: DataTypes.DATEONLY,
    jumlah_bayar: DataTypes.DOUBLE,
    sisa_tagihan: DataTypes.DOUBLE
}, { 
    tableName: 'tb_penerbitan_faktur', 
    timestamps: false,
    hooks: {
        beforeCreate: async (penerbitan) => {
            if (!penerbitan.no_faktur || penerbitan.no_faktur.trim() === '') {
                const date = penerbitan.tanggal_terbit ? new Date(penerbitan.tanggal_terbit) : new Date();
                const year = date.getFullYear().toString().slice(-2);
                const month = (date.getMonth() + 1).toString().padStart(2, '0');
                const prefix = `PF-${year}${month}-`;
                
                const latest = await PenerbitanFaktur.findOne({
                    where: {
                        no_faktur: {
                            [Op.like]: `${prefix}%`
                        }
                    },
                    order: [['id', 'DESC']]
                });
                
                let sequence = 1;
                if (latest && latest.no_faktur) {
                    const parts = latest.no_faktur.split('-');
                    if (parts.length === 3) {
                        sequence = parseInt(parts[2], 10) + 1;
                    }
                }
                penerbitan.no_faktur = `${prefix}${sequence.toString().padStart(4, '0')}`;
            }
        }
    }
});

module.exports = PenerbitanFaktur;