import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App.jsx";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routes } from "./routes.jsx";
import { io } from "socket.io-client";

const socket = io(import.meta.env.VITE_SOCKET_HOST);

socket.on("connect", () => {
  console.log("connected to socket.io as", socket.id);
  socket.emit("chat.message", "hello from client");
});

socket.on("connect_error", (err) => {
  console.error("socket.io connect error:", err);
});
socket.on("chat.message", (msg) => {
  console.log(`${msg.username}: ${msg.message}`);
});
const router = createBrowserRouter(routes);

ReactDOM.hydrateRoot(
  document.getElementById("root"),
  <React.StrictMode>
    <App>
      <RouterProvider router={router} />
    </App>
  </React.StrictMode>,
);
