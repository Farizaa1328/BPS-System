const { DataTypes } = require('sequelize');
const db = require('../config/db');

const BahanBaku = db.define('BahanBaku', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    kode_bahan: DataTypes.STRING,
    nama_bahan: DataTypes.STRING,
    jenis_bahan: DataTypes.STRING,
    warna: DataTypes.STRING,
    satuan: DataTypes.STRING,
    stok: DataTypes.DOUBLE,
    stok_minimum: DataTypes.DOUBLE,
    harga: DataTypes.DOUBLE,
    supplier: DataTypes.STRING,
    status: { type: DataTypes.STRING, defaultValue: 'Aktif' },
    keterangan: DataTypes.TEXT
}, {
    tableName: 'tb_bahan_baku',
    timestamps: false
});

module.exports = BahanBaku;
