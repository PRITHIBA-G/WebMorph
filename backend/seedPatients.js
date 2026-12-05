
require("dotenv").config();
const mongoose = require("mongoose");
const Patient = require("./models/Patient");

const patients = [
  { id: "P101", name: "Arun Kumar", department: "Cardiology", admission: "Waiting", test: "Pending", discharge: "Not Ready", testName: "ECG", testTime: "09:00", sampleType: "Blood", priority: "High", assignedLab: "Cardiology Lab", result: "Awaiting test" },
  { id: "P102", name: "Meera", department: "Neurology", admission: "Admitted", test: "Completed", discharge: "Pending", testName: "MRI Scan", testTime: "08:30", sampleType: "Imaging", priority: "Normal", assignedLab: "Imaging Unit", result: "Report available" },
  { id: "P103", name: "Rahul", department: "Orthopedics", admission: "Admitted", test: "Pending", discharge: "Delayed", testName: "X-Ray", testTime: "09:15", sampleType: "Imaging", priority: "High", assignedLab: "Radiology Lab", result: "Awaiting test" },
  { id: "P104", name: "Priya", department: "General Medicine", admission: "Waiting", test: "Completed", discharge: "Not Ready", testName: "CBC", testTime: "08:45", sampleType: "Blood", priority: "Normal", assignedLab: "Hematology Lab", result: "Report available" },
  { id: "P105", name: "Karthik", department: "Cardiology", admission: "Admitted", test: "Pending", discharge: "Delayed", testName: "Lipid Profile", testTime: "10:00", sampleType: "Blood", priority: "Normal", assignedLab: "Cardiology Lab", result: "Awaiting test" },
  { id: "P106", name: "Divya", department: "Neurology", admission: "Waiting", test: "Pending", discharge: "Not Ready", testName: "CT Scan", testTime: "09:30", sampleType: "Imaging", priority: "High", assignedLab: "Imaging Unit", result: "Awaiting test" },
  { id: "P107", name: "Sanjay", department: "Orthopedics", admission: "Admitted", test: "Completed", discharge: "Pending", testName: "Bone Density Test", testTime: "08:15", sampleType: "Imaging", priority: "Normal", assignedLab: "Radiology Lab", result: "Report available" },
  { id: "P108", name: "Anitha", department: "General Medicine", admission: "Waiting", test: "Pending", discharge: "Not Ready", testName: "Blood Glucose", testTime: "10:15", sampleType: "Blood", priority: "Normal", assignedLab: "Biochemistry Lab", result: "Awaiting test" },
  { id: "P109", name: "Vikram", department: "Cardiology", admission: "Admitted", test: "Completed", discharge: "Delayed", testName: "Echocardiogram", testTime: "08:00", sampleType: "Imaging", priority: "Normal", assignedLab: "Cardiology Lab", result: "Report available" },
  { id: "P110", name: "Kavya", department: "Orthopedics", admission: "Admitted", test: "Pending", discharge: "Delayed", testName: "Joint X-Ray", testTime: "10:30", sampleType: "Imaging", priority: "Normal", assignedLab: "Radiology Lab", result: "Awaiting test" }
];

async function seedPatients() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/webmorph_hospital");
    await Patient.deleteMany({});
    await Patient.insertMany(patients);
    console.log("10 patient records inserted successfully!");
  } catch (error) {
    console.log(error);
  } finally {
    await mongoose.disconnect();
  }
}

seedPatients();
