const { DataTypes } = require('sequelize');
const db = require('../config/db');

const User = db.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: true
    },
    email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: true,
        validate: {
            isEmail: {
                msg: 'Email tidak valid'
            }
        }
    },
    phone: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: true,
        validate: {
            isValidPhone(value) {
                if (value && String(value).replace(/\D/g, '').length < 10) {
                    throw new Error('Nomor telepon harus minimal 10 digit');
                }
            }
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: {
                msg: 'Password wajib diisi'
            }
        }
    },
    role: {
        type: DataTypes.ENUM('admin', 'user', 'customer', 'supplier', 'owner', 'manager'),
        defaultValue: 'user',
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('active', 'pending', 'blocked'),
        defaultValue: 'active',
        allowNull: false
    },
    profilePhoto: {
        type: DataTypes.STRING,
        allowNull: true
    },
    passwordResetToken: {
        type: DataTypes.STRING,
        allowNull: true
    },
    passwordResetExpires: {
        type: DataTypes.DATE,
        allowNull: true
    }
}, {
    tableName: 'tb_users',
    timestamps: true
});

module.exports = User;
