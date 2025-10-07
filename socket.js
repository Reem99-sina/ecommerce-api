// socket.js
let io;

module.exports = {
  init: (server) => {
    io = require("socket.io")(server, {
      cors: { origin: "*" },
    });
    io.on("connection", (socket) => {
      console.log("🔥 New client connected:", socket.id);
    });
    return io;
  },
  getIO: () => {
    if (!io) {
      throw new Error("❌ Socket.io not initialized!");
    }
    return io;
  },
};
