const express = require("express");
const cors = require('cors');
require("dotenv").config();
const app = express();
const mongoose = require("mongoose");

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected successfully"))
  .catch((error) => console.log("MongoDB connection error:", error));
app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
    res.send("Webmorph Backend is running");
});
app.get("/api/health", (req, res) => {
    res.json({ message: "WebMorph Backend is connected successfully!" });
});
const Patient = require("./models/Patient");

app.get("/api/patients", async (req, res) => {
  try {
    const patients = await Patient.find();
    res.json(patients);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch patients" });
  }
});
app.post("/api/intent", async (req, res) => {
  try {
    const { command } = req.body;

    if (!command || !command.trim()) {
      return res.status(400).json({ error: "Command is required" });
    }

    const { GoogleGenAI } = await import("@google/genai");
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `Understand this hospital operations command:
      "${command}"

      Return only valid JSON in this format:
      {
        "intent": "overview",
        "department": "Cardiology"
      }

      Allowed intents: overview, admission, laboratory, discharge.

      Allowed departments: Cardiology, Neurology,
      Orthopedics, General Medicine, All.

      Rules:
      - All patients or general hospital records: overview.
      - Waiting admissions: admission.
      - Pending lab tests: laboratory.
      - Delayed discharges: discharge.
      - Identify the department if mentioned.
      - If no department is mentioned, use All.
      - Never invent a department.
      - Return JSON only.`
    });

    const result = JSON.parse(response.text.trim());

    const allowedIntents = [
      "overview", "admission", "laboratory", "discharge"
    ];

    const allowedDepartments = [
      "Cardiology", "Neurology", "Orthopedics",
      "General Medicine", "All"
    ];

    res.json({
      intent: allowedIntents.includes(result.intent)
        ? result.intent : "overview",
      department: allowedDepartments.includes(result.department)
        ? result.department : "All"
    });

  } catch (error) {
    console.error("Gemini error:", error.message);
    res.status(500).json({ error: "Gemini request failed" });
  }
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
});