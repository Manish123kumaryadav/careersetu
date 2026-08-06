require('dotenv').config();
const http = require('http');
const { Server } = require('socket.io');
const app = require('./app');
const { sequelize, RefreshToken, PasswordResetToken } = require('./models');
const registerSocketHandlers = require('./sockets');

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  },
});

registerSocketHandlers(io);
app.set('io', io);

async function start() {
  try {
    await sequelize.authenticate();
    // The supplied legacy SQL dump predates these two security tables. In
    // development, create only the missing auth support tables automatically.
    // Production deployments must apply database/careersetu_db_patch.sql first.
    if (process.env.NODE_ENV !== 'production') {
      await Promise.all([RefreshToken.sync(), PasswordResetToken.sync()]);
    }
    console.log('Database connection established.');
    server.listen(PORT, () => {
      console.log(`CareerSetu API listening on port ${PORT} [${process.env.NODE_ENV}]`);
    });
  } catch (err) {
    console.error('Unable to start server:', err);
    process.exit(1);
  }
}

start();

module.exports = server;
