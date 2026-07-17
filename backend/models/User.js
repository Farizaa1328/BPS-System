const { DataTypes } = require('sequelize');
const db = require('../config/db');

const User = db.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: true
    },
    phone: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    role: {
        type: DataTypes.ENUM('admin', 'user', 'customer', 'supplier'),
        defaultValue: 'user',
        allowNull: false
    },
    profilePhoto: {
        type: DataTypes.STRING,
        allowNull: true
    }
}, {
    tableName: 'tb_users',
    timestamps: true
});

module.exports = User;
