import { useEffect } from "react";
import { socket } from "../services/socket";
import { toast } from "react-hot-toast";

function Dashboard() {
  useEffect(() => {
    // Connect socket
    socket.connect();

    // Events
    socket.on("connect", () => {
      console.log("Connected:", socket.id);
    });

    socket.on("disconnect", () => {
      console.log("Disconnected");
    });

    socket.on("connect_error", (err) => {
      console.log("Error:", err.message);
      toast.error(`Socket Error: ${err.message}`);
    });

    // Listener for newPost notifications
    socket.on("newPost", (data) => {
      console.log("New Event Received:", data);
      toast.success(data.message || "New content created!", {
        duration: 4000,
        icon: "✨",
      });
    });

    // Cleanup
    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("connect_error");
      socket.off("newPost");

      socket.disconnect();
    };
  }, []);

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Creator's Platform Dashboard</h1>
      <p>Status: <span style={{ color: "green" }}>Live & SECURE ✅</span></p>
      <div style={{ marginTop: "2rem", padding: "1rem", border: "1px solid #ccc", borderRadius: "8px" }}>
        <h3>Real-Time Notifications</h3>
        <p>You will see instant popups here when new posts are created.</p>
      </div>
    </div>
  );
}

export default Dashboard;