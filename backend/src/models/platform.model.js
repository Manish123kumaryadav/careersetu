/* Models for the tables supplied in careersetu_db.sql.  Keeping them together
 * makes the schema easy to audit while each feature uses an explicit model. */
module.exports = (sequelize, DataTypes) => {
  const id = { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true };
  const model = (name, fields, options = {}) => sequelize.define(name, { id, ...fields }, {
    tableName: options.tableName || name.toLowerCase() + 's', timestamps: options.timestamps !== false,
    underscored: true, ...options,
  });
  const Company = model('Company', { company_name: DataTypes.STRING, company_email: DataTypes.STRING, company_website: DataTypes.STRING, company_logo: DataTypes.STRING, industry: DataTypes.STRING, company_size: DataTypes.STRING, founded_year: DataTypes.INTEGER, headquarters: DataTypes.STRING, about: DataTypes.TEXT, is_verified: DataTypes.BOOLEAN, is_active: DataTypes.BOOLEAN }, { tableName: 'companies' });
  const Skill = model('Skill', { skill_name: { type: DataTypes.STRING, unique: true } }, { timestamps: false });
  const Education = model('Education', { user_id: DataTypes.BIGINT.UNSIGNED, institution_name: DataTypes.STRING, degree: DataTypes.STRING, field_of_study: DataTypes.STRING, start_date: DataTypes.DATEONLY, end_date: DataTypes.DATEONLY, description: DataTypes.TEXT }, { timestamps: false });
  const Experience = model('Experience', { user_id: DataTypes.BIGINT.UNSIGNED, company_name: DataTypes.STRING, job_title: DataTypes.STRING, employment_type: DataTypes.STRING, location: DataTypes.STRING, start_date: DataTypes.DATEONLY, end_date: DataTypes.DATEONLY, is_current: DataTypes.BOOLEAN, description: DataTypes.TEXT }, { timestamps: false });
  const UserSkill = model('UserSkill', { user_id: DataTypes.BIGINT.UNSIGNED, skill_id: DataTypes.BIGINT.UNSIGNED, proficiency: DataTypes.STRING }, { tableName: 'user_skills', timestamps: false });
  const CompanyRecruiter = model('CompanyRecruiter', { company_id: DataTypes.BIGINT.UNSIGNED, user_id: DataTypes.BIGINT.UNSIGNED, designation: DataTypes.STRING, is_primary: DataTypes.BOOLEAN }, { tableName: 'company_recruiters', timestamps: false });
  const Job = model('Job', { company_id: DataTypes.BIGINT.UNSIGNED, posted_by: DataTypes.BIGINT.UNSIGNED, title: DataTypes.STRING, description: DataTypes.TEXT, requirements: DataTypes.TEXT, employment_type: DataTypes.STRING, workplace_type: DataTypes.STRING, experience_level: DataTypes.STRING, minimum_experience: DataTypes.DECIMAL(4, 1), maximum_experience: DataTypes.DECIMAL(4, 1), minimum_salary: DataTypes.DECIMAL(12, 2), maximum_salary: DataTypes.DECIMAL(12, 2), currency: DataTypes.STRING, city: DataTypes.STRING, state: DataTypes.STRING, country: DataTypes.STRING, application_deadline: DataTypes.DATEONLY, application_email: DataTypes.STRING, application_url: DataTypes.STRING, status: DataTypes.STRING, is_featured: DataTypes.BOOLEAN, views_count: DataTypes.INTEGER });
  const JobSkill = model('JobSkill', { job_id: DataTypes.BIGINT.UNSIGNED, skill_id: DataTypes.BIGINT.UNSIGNED, is_required: DataTypes.BOOLEAN }, { tableName: 'job_skills', timestamps: false });
  const JobApplication = model('JobApplication', { job_id: DataTypes.BIGINT.UNSIGNED, candidate_id: DataTypes.BIGINT.UNSIGNED, resume_url: DataTypes.STRING, cover_letter: DataTypes.TEXT, status: DataTypes.STRING, recruiter_notes: DataTypes.TEXT, applied_at: DataTypes.DATE }, { tableName: 'job_applications', createdAt: false, updatedAt: 'updated_at' });
  const SavedJob = model('SavedJob', { user_id: DataTypes.BIGINT.UNSIGNED, job_id: DataTypes.BIGINT.UNSIGNED }, { tableName: 'saved_jobs', timestamps: false });
  const Post = model('Post', { user_id: DataTypes.BIGINT.UNSIGNED, content: DataTypes.TEXT, media_url: DataTypes.STRING, media_type: DataTypes.STRING, visibility: DataTypes.STRING, likes_count: DataTypes.INTEGER, comments_count: DataTypes.INTEGER, is_active: DataTypes.BOOLEAN });
  const PostLike = model('PostLike', { post_id: DataTypes.BIGINT.UNSIGNED, user_id: DataTypes.BIGINT.UNSIGNED }, { tableName: 'post_likes', timestamps: false });
  const Comment = model('Comment', { post_id: DataTypes.BIGINT.UNSIGNED, user_id: DataTypes.BIGINT.UNSIGNED, parent_comment_id: DataTypes.BIGINT.UNSIGNED, content: DataTypes.TEXT, is_active: DataTypes.BOOLEAN });
  const Connection = model('Connection', { sender_id: DataTypes.BIGINT.UNSIGNED, receiver_id: DataTypes.BIGINT.UNSIGNED, status: DataTypes.STRING });
  const Conversation = model('Conversation', { user_one_id: DataTypes.BIGINT.UNSIGNED, user_two_id: DataTypes.BIGINT.UNSIGNED }, { timestamps: false });
  const Message = model('Message', { conversation_id: DataTypes.BIGINT.UNSIGNED, sender_id: DataTypes.BIGINT.UNSIGNED, message: DataTypes.TEXT, message_type: DataTypes.STRING, is_read: DataTypes.BOOLEAN }, { timestamps: false });
  const Notification = model('Notification', { user_id: DataTypes.BIGINT.UNSIGNED, sender_id: DataTypes.BIGINT.UNSIGNED, type: DataTypes.STRING, title: DataTypes.STRING, message: DataTypes.STRING, reference_id: DataTypes.BIGINT.UNSIGNED, is_read: DataTypes.BOOLEAN }, { timestamps: false });
  const models = { Company, Skill, Education, Experience, UserSkill, CompanyRecruiter, Job, JobSkill, JobApplication, SavedJob, Post, PostLike, Comment, Connection, Conversation, Message, Notification };
  Object.values(models).forEach((m) => { m.associate = () => { }; });
  Company.associate = (all) => {
    Job.belongsTo(Company, { foreignKey: 'company_id' });
    Job.belongsTo(all.User, { foreignKey: 'posted_by', as: 'poster' });
    JobApplication.belongsTo(Job, { foreignKey: 'job_id' });
    JobApplication.belongsTo(all.User, { foreignKey: 'candidate_id', as: 'candidate' });
    Post.belongsTo(all.User, { foreignKey: 'user_id' });
    Comment.belongsTo(all.User, { foreignKey: 'user_id' });
    Connection.belongsTo(all.User, { foreignKey: 'sender_id', as: 'sender' });
    Connection.belongsTo(all.User, { foreignKey: 'receiver_id', as: 'receiver' });
    UserSkill.belongsTo(Skill, { foreignKey: 'skill_id' });
  };
  Company.extraModels = models;
  return Company;
};
