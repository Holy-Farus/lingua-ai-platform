'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('users', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },
      password: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      username: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      role: {
        type: Sequelize.ENUM('user', 'admin'),
        defaultValue: 'user',
        allowNull: false,
      },
      nativeLanguage: {
        type: Sequelize.STRING,
        defaultValue: 'ru',
      },
      learningLanguage: {
        type: Sequelize.STRING,
        defaultValue: 'en',
      },
      level: {
        type: Sequelize.ENUM('A1', 'A2', 'B1', 'B2', 'C1', 'C2'),
        defaultValue: 'A1',
      },
      avatar: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      streak: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
      },
      totalXP: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('users');
  },
};
