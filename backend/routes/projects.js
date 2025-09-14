import express from "express";
import Project from "../models/Project.js";

const router = express.Router();

// GET projects
router.get("/", async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

// Seed data if empty
router.post("/seed", async (req, res) => {
  const count = await Project.countDocuments();
  if (count === 0) {
    await Project.insertMany(req.body);
    res.json({ message: "Projects seeded!" });
  } else {
    res.json({ message: "Projects already exist." });
  }
});

export default router;
