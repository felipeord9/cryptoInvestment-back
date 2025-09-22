const { Crypto, CryptoSchema} = require('./crypto')
const { Price, PriceSchema} = require('./price')

function setupModels(sequelize) {
  Crypto.init(CryptoSchema, Crypto.config(sequelize))
  Price.init(PriceSchema, Price.config(sequelize))

  Crypto.associate(sequelize.models)
  Price.associate(sequelize.models)
}

module.exports = setupModels