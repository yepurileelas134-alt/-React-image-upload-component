import { io } from "socket.io-client";

const URL = "http://localhost:5000";

// In a real app, you would get this from localStorage after login
const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEyMyIsImVtYWlsIjp0ZXN0QGV4YW1wbGUuY29tIn0.mock_signature";

export const socket = io(URL, {
  autoConnect: false,
  auth: {
    token: localStorage.getItem("token") || mockToken,
  },
});