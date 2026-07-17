const { Sequelize } = require('sequelize');

const db = new Sequelize('db_bintang_plastik', 'root', '', {
    host: 'localhost',
    port: 3306,
    dialect: 'mysql',
    
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    
    // Connection pool settings - untuk manage multiple connections
    pool: {
        max: 5,              // Maximum number of connections
        min: 0,              // Minimum number of connections  
        acquire: 30000,      // Time to acquire connection (ms)
        idle: 10000          // Time before idle connection is released (ms)
    },
    
    // Connection timeout settings
    dialectOptions: {
        connectTimeout: 10000,  // 10 seconds connection timeout
        timezone: '+07:00',     // Set timezone to WIB
        dateStrings: true       // Return DATETIME as strings
    },
    
    // Timezone
    timezone: '+07:00',
    
    // Query timeout
    define: {
        timestamps: true,
        freezeTableName: true
    }
});

module.exports = db;