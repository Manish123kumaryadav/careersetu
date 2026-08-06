module.exports = (sequelize, DataTypes) => {
  const PasswordResetToken = sequelize.define(
    'PasswordResetToken',
    {
      id: {
        type: DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      user_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
      tokenHash: { type: DataTypes.STRING, allowNull: false, field: 'token_hash' },
      expiresAt: { type: DataTypes.DATE, allowNull: false, field: 'expires_at' },
      used: { type: DataTypes.BOOLEAN, defaultValue: false },
    },
    { tableName: 'password_reset_tokens', timestamps: true, underscored: true }
  );

  PasswordResetToken.associate = (models) => {
    PasswordResetToken.belongsTo(models.User, { foreignKey: 'user_id' });
  };

  return PasswordResetToken;
};
