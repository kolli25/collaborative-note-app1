// app/lib/socket.js
import { io } from "socket.io-client";

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:4000";


const socket = io(BACKEND_URL, {
  transports: ["websocket"],
  reconnection: true,
  reconnectionAttempts: 10,
  reconnectionDelay: 1000,
  autoConnect: true,
});

socket.on("connect", () => {
  console.log(" Connected to backend:", socket.id);
});

socket.on("disconnect", (reason) => {
  console.warn(" Disconnected from backend:", reason);
});

socket.on("connect_error", (err) => {
  console.error(" Socket connection error:", err.message);
});

export default socket;
