import express from "express";
import { getMessage } from "../controllers/sampleController.js";
import postsRoutes from "./posts.js";

const routes = (io) => {
  const router = express.Router();

  router.get("/message", getMessage);
  router.use("/posts", postsRoutes(io));

  return router;
};

export default routes;