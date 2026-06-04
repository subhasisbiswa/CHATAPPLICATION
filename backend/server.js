import express from "express";
import cors from "cors";
import { Server } from "socket.io";
import http from "http";

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log("Connected:", socket.id);

  socket.on("message", (data) => {
    io.emit("welcome", {
      message: data.message,
      name: data.name,
      profilePic: data.profilePic,
      sender: socket.id,
    });
  });

  socket.on("disconnect", () => {
    console.log("Disconnected:", socket.id);
  });
});

server.listen(3000, () => {
  console.log("Server Running On Port 3000");
});