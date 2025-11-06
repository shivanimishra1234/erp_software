import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema(
  {
    studentId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

// Ensure uniqueness at DB level
StudentSchema.index({ studentId: 1 }, { unique: true });

const Student = mongoose.model("Student", StudentSchema);
export default Student;