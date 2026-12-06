# WebMorph – Intent-Adaptive Hospital Operations Workspace

WebMorph is an AI-powered hospital operations workspace that dynamically reorganizes its interface based on the user's operational intent. It provides four task-focused workspaces for monitoring hospital activities.

## Features

- **Overview:** Hospital statistics, department activity and operational alerts.
- **Admission:** Waiting and admitted patient records with department filters.
- **Laboratory:** Pending and completed tests, priority indicators and patient selection.
- **Discharge:** Delayed, pending and not-ready discharge information.
- **AI Intent Detection:** Uses Google Gemini to classify natural-language commands and identify the relevant workspace.
- **Dynamic Interface:** Changes information hierarchy and components according to the selected workspace.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| AI Integration | Google Gemini API |
| Deployment | Vercel, Render |

## System Architecture

```text
             User
               |
               v
      React + Vite Frontend
            (Vercel)
               |
               v
       Node.js + Express
            (Render)
          /         \
         v           v
    Gemini API   MongoDB Atlas
    Intent       Patient Records
    Detection
```

The backend handles intent classification requests and patient-data retrieval. React displays the appropriate workspace based on the classified intent.

## Patient Data

- MongoDB Atlas stores 10 fictional patient records.
- Patient IDs: P101–P110.
- Records include department, admission status, laboratory status and discharge status.

## Live Demo

- **Frontend:** https://web-morph-dun.vercel.app/
- **Backend:** https://webmorph-pyoy.onrender.com
- **GitHub:** https://github.com/PRITHIBA-G/WebMorph

## Run Locally

Clone the repository:

```bash
git clone https://github.com/PRITHIBA-G/WebMorph.git
cd WebMorph
```

**1. Backend**

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
node server.js
```

**2. Frontend**

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## Limitations

- Uses fictional patient data.
- Authentication and authorization are not implemented.
- No real hospital system integration.
- No clinical decision support.
- Developed as a hackathon prototype, not a production-ready hospital system.

## Future Scope

- Role-based access and permissions.
- Real-time hospital data integration.
- Audit trails and expanded operational workflows.
- Usability testing and performance evaluation.

---

**WebMorph – From static dashboards to interfaces that adapt to operational intent.**
