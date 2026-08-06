'use strict';
const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');

module.exports = {
  up: async (queryInterface) => {
    const password = await bcrypt.hash('Password@123', 12);
    const now = new Date();

    const users = [
      { id: uuidv4(), firstName: 'Rahul', lastName: 'Verma', email: 'candidate@careersetu.com', role: 'candidate' },
      { id: uuidv4(), firstName: 'Priya', lastName: 'Mehta', email: 'recruiter@careersetu.com', role: 'recruiter' },
      { id: uuidv4(), firstName: 'Admin', lastName: 'User', email: 'admin@careersetu.com', role: 'admin' },
    ].map((u) => ({
      ...u,
      password,
      isEmailVerified: true,
      status: 'active',
      createdAt: now,
      updatedAt: now,
    }));

    await queryInterface.bulkInsert('users', users);

    const profiles = users.map((u) => ({
      id: uuidv4(),
      userId: u.id,
      headline: u.role === 'recruiter' ? 'Recruiter at CareerSetu' : 'Full Stack Developer',
      profileCompletion: 40,
      visibility: 'public',
      createdAt: now,
      updatedAt: now,
    }));
    await queryInterface.bulkInsert('profiles', profiles);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('profiles', null, {});
    await queryInterface.bulkDelete('users', null, {});
  },
};
