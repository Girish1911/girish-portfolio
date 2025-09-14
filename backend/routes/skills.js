import express from "express";
import Skill from "../models/Skill.js";

const router = express.Router();

// GET skills
router.get("/", async (req, res) => {
  const skills = await Skill.find();
  res.json(skills);
});

// Seed data if empty
router.post("/seed", async (req, res) => {
  const count = await Skill.countDocuments();
  if (count === 0) {
    await Skill.insertMany(req.body);
    res.json({ message: "Skills seeded!" });
  } else {
    res.json({ message: "Skills already exist." });
  }
});

export default router;
