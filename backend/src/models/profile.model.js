module.exports = (sequelize, DataTypes) => {
  const Profile = sequelize.define(
    "Profile",
    {
      id: {
        type: DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },

      user_id: {
        type: DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        unique: true,
      },

      headline: {
        type: DataTypes.STRING,
      },

      about: {
        type: DataTypes.TEXT,
      },

      current_job_title: {
        type: DataTypes.STRING,
      },

      current_company: {
        type: DataTypes.STRING,
      },

      experience_years: {
        type: DataTypes.DECIMAL(4, 1),
        defaultValue: 0,
      },

      city: {
        type: DataTypes.STRING,
      },

      state: {
        type: DataTypes.STRING,
      },

      country: {
        type: DataTypes.STRING,
        defaultValue: "India",
      },

      pincode: {
        type: DataTypes.STRING,
      },

      linkedin_url: {
        type: DataTypes.STRING,
      },

      github_url: {
        type: DataTypes.STRING,
      },

      portfolio_url: {
        type: DataTypes.STRING,
      },

      resume_url: {
        type: DataTypes.STRING,
      },

      profile_visibility: {
        type: DataTypes.ENUM("public", "connections", "private"),
        defaultValue: "public",
      },
    },
    {
      tableName: "profiles",
      timestamps: true,
      underscored: true,
    }
  );

  Profile.associate = (models) => {
    Profile.belongsTo(models.User, {
      foreignKey: "user_id",
      as: "user",
      onDelete: "CASCADE",
    });
  };

  return Profile;
};
