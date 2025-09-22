const { Model, DataTypes, Sequelize } = require("sequelize");
const { CRYPTO_TABLE , Crypto } = require('./crypto');

const PRICE_TABLE = 'price'

const PriceSchema = {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  price: {
    type: DataTypes.DECIMAL(18, 8),
    allowNull: false,
  },
  volume_24h: {
    type: DataTypes.DECIMAL(18, 2),
    allowNull: false,
  },
  percent_change_24h: {
    type: DataTypes.DECIMAL(10, 4),
    allowNull: false,
  },
  timestamp: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  cryptoId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: "crypto_id",
    references: {
      model: CRYPTO_TABLE,
      key: "id",
    },
    onUpdate: "CASCADE",
    onDelete: "CASCADE",
  }
}

class Price extends Model {
  static associate(models) {
    this.belongsTo(models.Crypto, {
      as: "crypto",
      foreignKey: "cryptoId",
    });
  }

  static config(sequelize) {
    return {
      sequelize,
      tableName: PRICE_TABLE,
      modelName: 'Price',
      timestamps: false
    }
  }
}

module.exports = {
  PRICE_TABLE,
  PriceSchema,
  Price
}