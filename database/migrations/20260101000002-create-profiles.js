'use strict';
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('profiles', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      userId: {
        type: Sequelize.UUID,
        allowNull: false,
        unique: true,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE',
      },
      headline: { type: Sequelize.STRING, allowNull: true },
      about: { type: Sequelize.TEXT, allowNull: true },
      avatarUrl: { type: Sequelize.STRING, allowNull: true },
      coverUrl: { type: Sequelize.STRING, allowNull: true },
      location: { type: Sequelize.STRING, allowNull: true },
      currentTitle: { type: Sequelize.STRING, allowNull: true },
      currentCompany: { type: Sequelize.STRING, allowNull: true },
      resumeUrl: { type: Sequelize.STRING, allowNull: true },
      portfolioUrl: { type: Sequelize.STRING, allowNull: true },
      githubUrl: { type: Sequelize.STRING, allowNull: true },
      profileCompletion: { type: Sequelize.INTEGER, defaultValue: 10 },
      visibility: { type: Sequelize.ENUM('public', 'connections', 'private'), defaultValue: 'public' },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
    });
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('profiles');
  },
};
