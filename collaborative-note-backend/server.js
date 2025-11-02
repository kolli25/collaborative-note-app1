
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);


const io = new Server(server, {
  cors: {
    origin: ["http://localhost:3000", "https://collaborative-note.vercel.app"],
    methods: ["GET", "POST"],
  },
});

let notes = [];

//  Socket event handlers
io.on("connection", (socket) => {
  console.log(" Client connected:", socket.id);

  // Send current notes to the new user
  socket.emit("notes:init", notes);

  //  Handle note creation or update
  socket.on("note:update", (updatedNote) => {
    const index = notes.findIndex((n) => n.id === updatedNote.id);
    if (index >= 0) {
      notes[index] = updatedNote;
    } else {
      notes.push(updatedNote);
    }

    console.log(" Note updated:", updatedNote.id);
    socket.broadcast.emit("note:updated", updatedNote);
  });

  //  Handle note deletion
  socket.on("note:delete", (id) => {
    notes = notes.filter((n) => n.id !== id);
    console.log(" Note deleted:", id);
    socket.broadcast.emit("note:deleted", id);
  });

  //  Handle typing indicator
  socket.on("typing", (data) => {
    socket.broadcast.emit("user:typing", data);
  });

  socket.on("disconnect", () => {
    console.log(" Client disconnected:", socket.id);
  });
});

//  Simple REST test endpoint
app.get("/", (req, res) => res.send(" Collaborative Notes Backend Running"));

const PORT = process.env.PORT || 4000;
server.listen(PORT, () =>
  console.log(` Server running on http://localhost:${PORT}`)
);
