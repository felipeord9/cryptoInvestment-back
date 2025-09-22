"use strict";

const { CRYPTO_TABLE, CryptoSchema } = require("../models/crypto");
const { PRICE_TABLE, PriceSchema } = require("../models/price");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable(CRYPTO_TABLE, CryptoSchema);
    await queryInterface.createTable(PRICE_TABLE, PriceSchema);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable(CRYPTO_TABLE);
    await queryInterface.dropTable(PRICE_TABLE);
  },
};
