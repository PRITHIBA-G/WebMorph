
const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: String,
  department: String,
  admission: String,
  test: String,
  discharge: String,
  testName: String,
  testTime: String,
  sampleType: String,
  priority: String,
  assignedLab: String,
  result: String
});

module.exports = mongoose.model("Patient", patientSchema);
