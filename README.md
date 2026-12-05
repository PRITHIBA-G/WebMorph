# WebMorph – Intent-Adaptive Hospital Operations Workspace

WebMorph is an intent-adaptive hospital operations workspace that dynamically reorganizes its interface based on the user's intent.

Instead of using a traditional static dashboard, WebMorph adapts its layout, components, information hierarchy, and workspace views to help hospital staff focus on specific operational tasks.

## Problem Statement

Traditional hospital dashboards display the same information and layout regardless of the user's task. This can make it difficult to focus on specific operations such as patient admissions, laboratory tests, and discharges.

## Our Solution

WebMorph transforms a single hospital dashboard into specialized workspaces based on natural-language user commands.

Users can enter commands, and the system identifies their intent and switches to the relevant workspace.

## Key Features

- **Intent-Based Navigation:** Switch between workspaces using natural-language commands.
- **Overview Workspace:** Provides a general view of hospital operations.
- **Admission Workspace:** Organizes waiting and admitted patients into a dedicated workflow.
- **Laboratory Workspace:** Displays pending tests, department filters, priorities, and test queues.
- **Discharge Workspace:** Organizes discharge queues by status and department.
- **Dynamic Interface:** Each workspace has its own layout, visual hierarchy, and task-focused components.
- **Department Filtering:** Filter patient records by hospital department.

## Technology Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- Gemini API

## Project Structure

```text
WebMorph/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   ├── package.json
│   └── index.html
│
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/PRITHIBA-G/WebMorph.git
cd WebMorph
```

### 2. Start the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add your Gemini API key using the environment variable expected by `server.js`.

Start the backend:

```bash
node server.js
```

### 3. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Example Commands

- Show me pending laboratory tests in Cardiology.
- Display waiting admissions.
- Show delayed discharges.
- Give me an overview of hospital operations.

## Project Goal

To demonstrate how user intent can reshape an interface beyond responsive resizing, creating task-specific workspaces that improve focus and usability.

---

**Built for WD-02: Interfaces That Reconfigure Around User Intent.**
