module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define(
    "User",
    {
      id: {
        type: DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },

      firstName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "first_name",
      },

      lastName: {
        type: DataTypes.STRING,
        allowNull: true,
        field: "last_name",
      },

      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },

      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      role: {
        type: DataTypes.ENUM(
          "candidate",
          "recruiter",
          "admin"
        ),
        defaultValue: "candidate",
      },
      phone: { type: DataTypes.STRING, allowNull: true },
      profileImage: { type: DataTypes.STRING, allowNull: true, field: 'profile_image' },

      isEmailVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        field: "is_email_verified",
      },

      isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
        field: "is_active",
      },

      lastLoginAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: "last_login_at",
      },
    },
    {
      tableName: "users",
      timestamps: true,
      underscored: true,
    }
  );

  User.associate = (models) => {
    User.hasOne(models.Profile, {
      foreignKey: "user_id",
      as: "profile",
      onDelete: "CASCADE",
    });

    User.hasMany(models.RefreshToken, {
      foreignKey: "user_id",
      as: "refreshTokens",
      onDelete: "CASCADE",
    });
  };

  return User;
};
