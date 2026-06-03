 
const app = require("./src/app");

const http = require("http");
const { Server } = require("socket.io");
 

// Create HTTP server
const server = http.createServer(app);

// Create Socket.IO server
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Socket connection
io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  // Welcome message to client
  socket.emit("message", "Welcome to Socket.IO Server");

  // Receive message from client
  socket.on("message", (data) => {
    console.log("Received from client:", data);

    // Send response back to same client
    socket.emit("message", `Server received: ${data}`);
  });

  // Broadcast to all clients (optional example)
  socket.on("broadcast", (data) => {
    io.emit("message", `Broadcast: ${data}`);
  });

  // Disconnect event
  socket.on("disconnect", () => {
    console.log("User Disconnected:", socket.id);
  });

  // Error handling
  socket.on("error", (err) => {
    console.log("Socket error:", err.message);
  });
});

// Server port
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});