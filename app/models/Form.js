import mongoose from "mongoose";

const DocumentSchema = new mongoose.Schema({
  fileName: String,
  fileType: String,
  fileUrl: String,
});

const FormSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: String,
  dob: String,
  resStreet1: String,
  resStreet2: String,
  permStreet1: String,
  permStreet2: String,
  documents: [DocumentSchema],
}, { timestamps: true });

export default mongoose.models.Form || mongoose.model("Form", FormSchema);
