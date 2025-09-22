'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.removeColumn('crypto', 'createdAt');
  },

  async down(queryInterface, Sequelize) {
    // 👇 en caso de querer revertir la migración, se vuelve a crear la columna
    await queryInterface.addColumn('crypto', 'createdAt', {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
    });
  }
};
