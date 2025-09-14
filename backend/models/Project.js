import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  tech: [String],
  image: String,
  liveUrl: String,
  githubUrl: String,
});

export default mongoose.model("Project", projectSchema);
