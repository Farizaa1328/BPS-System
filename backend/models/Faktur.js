const { DataTypes, Op } = require('sequelize');
const db = require('../config/db');

const Faktur = db.define('Faktur', {
    id: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    tanggal_terbit: {
        type: DataTypes.DATEONLY
    },
    customer: {
        type: DataTypes.STRING
    },
    no_faktur: {
        type: DataTypes.STRING
    },
    item: {
        type: DataTypes.STRING
    },
    no_po: {
        type: DataTypes.STRING
    },
    qty: {
        type: DataTypes.INTEGER
    },
    harga: {
        type: DataTypes.DOUBLE
    },
    total: {
        type: DataTypes.DOUBLE
    },
    tanggal_bayar: {
        type: DataTypes.DATEONLY
    },
    jumlah_bayar: {
        type: DataTypes.DOUBLE
    },
    sisa_tagihan: {
        type: DataTypes.DOUBLE
    }
}, {
    tableName: 'tb_faktur',
    timestamps: false,
    hooks: {
        beforeCreate: async (faktur) => {
            if (!faktur.no_faktur || faktur.no_faktur.trim() === '') {
                const date = faktur.tanggal_terbit ? new Date(faktur.tanggal_terbit) : new Date();
                const year = date.getFullYear().toString().slice(-2);
                const month = (date.getMonth() + 1).toString().padStart(2, '0');
                const prefix = `FAK-${year}${month}-`;
                
                const latest = await Faktur.findOne({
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
                faktur.no_faktur = `${prefix}${sequence.toString().padStart(4, '0')}`;
            }
        }
    }
});

module.exports = Faktur;