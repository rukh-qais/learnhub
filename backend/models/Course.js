import mongoose from "mongoose";
const courseSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  instructor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true, min: 0 }
}, { timestamps: true });
export default mongoose.model("Course", courseSchema);
