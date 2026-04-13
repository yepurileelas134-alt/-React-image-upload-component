import express from "express";

const postsRoutes = (io) => {
  const router = express.Router();

  // Mock Post Creation Route
  router.post("/", async (req, res) => {
    try {
      const { title, content, username } = req.body;

      // Simulate saving to database
      const newPost = {
        id: Date.now(),
        title,
        content,
        username: username || "Anonymous",
        createdAt: new Date(),
      };

      console.log("New post created:", newPost);

      // Emit real-time event to all connected clients
      io.emit("newPost", {
        message: `New post created by ${newPost.username}!`,
        post: newPost,
      });

      res.status(201).json({
        success: true,
        message: "Post created successfully and notification emitted!",
        post: newPost,
      });
    } catch (error) {
      console.error("Error creating post:", error);
      res.status(500).json({ success: false, message: "Server Error" });
    }
  });

  return router;
};

export default postsRoutes;
