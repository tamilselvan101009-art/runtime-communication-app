const express = require("express");
const app = express();
const http = require("http").createServer(app);

const io = require("socket.io")(http);

app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("User Connected");

  socket.on("userInfo", (user) => {
    console.log("User Info:", user);
    socket.user = user;
    io.emit("userJoined", user);
  });

  socket.on("message", (msg) => {
    io.emit("message", msg);
  });

  socket.on("file", (file) => {
    io.emit("file", file);
  });

  socket.on("draw", (data) => {
    socket.broadcast.emit("draw", data);
  });

  socket.on("clearBoard", () => {
    socket.broadcast.emit("clearBoard");
  });

  socket.on("disconnect", () => {
    console.log("User Disconnected", socket.user ? socket.user.username : "Unknown");
  });
});

http.listen(3000, () => {
  console.log("Server Running");
});