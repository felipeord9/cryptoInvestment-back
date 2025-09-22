const { Model, DataTypes, Sequelize } = require("sequelize");
const CRYPTO_TABLE = 'crypto'

const CryptoSchema = {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    allowNull: false,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  symbol: {
    type: DataTypes.STRING,
    allowNull: false,
  }
}

class Crypto extends Model {
  static associate(models) {
    this.hasMany(models.Price, {
      as: "prices",
      foreignKey: "cryptoId",
    });
  }

  static config(sequelize) {
    return {
      sequelize,
      tableName: CRYPTO_TABLE,
      modelName: 'Crypto',
      timestamps: false
    }
  }
}

module.exports = {
  CRYPTO_TABLE,
  CryptoSchema,
  Crypto
}