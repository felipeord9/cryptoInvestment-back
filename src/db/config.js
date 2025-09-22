const { config} = require("../config/config")

module.exports = {
  production: {
    url: config.dbUrl,
    dialect: 'mysql',
    dialectOptions: {
      ssl: {
        rejectUnauthorized: false
      }
    }
  },
  development: {
    url: config.dbUrl,
    dialect: 'mysql'
  },
}