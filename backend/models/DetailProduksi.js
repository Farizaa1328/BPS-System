const { DataTypes } = require('sequelize');
const db = require('../config/db');

const DetailProduksi = db.define('DetailProduksi', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_produksi: DataTypes.INTEGER,
    kode_produksi: DataTypes.STRING,
    id_bahan_baku: DataTypes.INTEGER,
    nama_bahan: DataTypes.STRING,
    qty_pakai: DataTypes.DOUBLE,
    satuan: DataTypes.STRING,
    tanggal_pakai: DataTypes.DATEONLY,
    operator: DataTypes.STRING,
    status: { type: DataTypes.STRING, defaultValue: 'Diproses' },
    keterangan: DataTypes.TEXT
}, {
    tableName: 'tb_detail_produksi',
    timestamps: false
});

module.exports = DetailProduksi;
