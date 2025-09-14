import mongoose from "mongoose";

const skillSchema = new mongoose.Schema({
  name: String,
  icon: String,
});

export default mongoose.model("Skill", skillSchema);
