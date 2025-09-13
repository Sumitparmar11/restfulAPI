import mongoose from "mongoose";

// define Schema for admin

const adminSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  gender: { type: String, required: true },
  email: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true, trim: true },
  profileImage: { type: String },
  createdon: { type: Date, default: Date.now },
});

//compiling schema into model
const adminModel = mongoose.model("admin", adminSchema);
export default adminModel;
