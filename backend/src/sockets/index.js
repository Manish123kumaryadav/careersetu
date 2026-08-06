const { verifyAccessToken } = require('../utils/token');

module.exports = function registerSocketHandlers(io) {
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error('Not authenticated'));
      const decoded = verifyAccessToken(token);
      socket.userId = decoded.sub;
      next();
    } catch {
      next(new Error('Invalid or expired token'));
    }
  });

  io.on('connection', (socket) => {
    socket.join(`user:${socket.userId}`);

    // Phase 7 will add: conversation rooms, message events,
    // typing indicators, online/offline presence broadcasting.

    socket.on('disconnect', () => {
      // presence cleanup will go here
    });
  });
};
