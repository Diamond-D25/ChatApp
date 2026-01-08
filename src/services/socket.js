import { io } from "socket.io-client";

export const socket = io("http://192.168.1.70:3000", {
  autoConnect: false,
});

export const connectSocket = (userId) => {
  socket.connect();
  socket.emit("join", userId);
};
