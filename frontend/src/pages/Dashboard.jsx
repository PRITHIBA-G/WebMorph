import { useState, useEffect } from "react";
import StatCard from "../components/StatCard";
import PatientTable from "../components/PatientTable";
import CommandBar from "../components/CommandBar";
import { detectIntent } from "../services/intentService";


function Dashboard() {
    const [patients, setPatients] = useState([]);

useEffect(() => {
fetch("https://webmorph-pyoy.onrender.com/api/patients")        .then((res) => res.json())
        .then((data) => setPatients(data))
        .catch((error) => console.log("Patient loading error:", error));
}, []);
    const [userCommand, setUserCommand] = useState("");
    const [intent, setIntent] = useState("overview");
    const [departmentFilter, setDepartmentFilter] = useState("All");
    const [selectedDischargeStatus, setSelectedDischargeStatus] = useState("Delayed");
    const [labDepartmentFilter, setLabDepartmentFilter] = useState("All");
    const [dischargeDepartmentFilter, setDischargeDepartmentFilter] = useState("All");
    const [overviewDepartmentFilter, setOverviewDepartmentFilter] = useState("All");
    const [isLoading, setIsLoading] = useState(false);

    // Laboratory workspace states
    const [selectedLabDepartment, setSelectedLabDepartment] = useState("Cardiology");
    const [selectedLabPatient, setSelectedLabPatient] = useState(null);
    const [showAllWaiting, setShowAllWaiting] = useState(false);
const [showAllAdmitted, setShowAllAdmitted] = useState(false);
const [selectedDischargePatient, setSelectedDischargePatient] = useState(null);    
const handleCommand = async (command) => {
        setDepartmentFilter("All");
        setLabDepartmentFilter("All");
        setDischargeDepartmentFilter("All");
        try {
            const res = await fetch("https://webmorph-pyoy.onrender.com/api/intent", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ command })
            });

            if (!res.ok) throw new Error("Gemini request failed");
            const data = await res.json();
            setIntent(data.intent);
            setOverviewDepartmentFilter(data.department);
            setDepartmentFilter(data.department);
            setLabDepartmentFilter(data.department);
            setDischargeDepartmentFilter(data.department);
        } catch (error) {
            console.log(error);
            setIntent(detectIntent(command));
        } finally {
            setIsLoading(false);
        }
    };

    const totalPatients = patients.length;
    const waitingAdmissions = patients.filter((p) => p.admission?.trim().toLowerCase() === "waiting").length;
    const pendingtests = patients.filter((p) => p.test === "Pending").length;
    const completedTests = patients.filter((p) => p.test === "Completed").length;

    const pendingCardiologyTests = patients.filter(
        (p) => p.test === "Pending" && p.department === "Cardiology"
    ).length;

    const pendingNeurologyTests = patients.filter(
        (p) => p.test === "Pending" && p.department === "Neurology"
    ).length;

    const delayedDischarges = patients.filter((p) => p.discharge === "Delayed").length;

    const departmentStats = [...new Set(patients.map((p) => p.department))].map((department) => ({
        name: department,
        count: patients.filter((p) => p.department === department).length
    }));

    // Laboratory queue calculations
    const labDepartments = [...new Set(patients.map((p) => p.department))];

    const selectedLabPatients = patients
        .filter((p) =>
            p.department === selectedLabDepartment &&
            p.test === "Pending"
        )
        .sort((a, b) => a.testTime.localeCompare(b.testTime));

    
    const admissionWaitingPatients = patients.filter((p) =>
        p.admission === "Waiting" &&
        (departmentFilter === "All" || p.department === departmentFilter)
    );

    const admissionAdmittedPatients = patients.filter((p) =>
        p.admission === "Admitted" &&
        (departmentFilter === "All" || p.department === departmentFilter)
    );

    const cardiologyAdmissions = patients.filter(
        (p) => p.admission === "Waiting" && p.department === "Cardiology"
    ).length;

    const generalMedicineAdmissions = patients.filter(
        (p) => p.admission === "Waiting" && p.department === "General Medicine"
    ).length;

    const filteredPatients = patients.filter((p) => {
        const matchesIntent =
            intent === "admission" ? p.admission === "Waiting" :
            intent === "laboratory" ? p.test === "Pending" :
            intent === "discharge" ? p.discharge === "Delayed" : true;

        const matchesAdmissionDepartment =
            intent !== "admission" || departmentFilter === "All" || p.department === departmentFilter;

        const matchesLabDepartment =
            intent !== "laboratory" || labDepartmentFilter === "All" || p.department === labDepartmentFilter;

        const matchesDischargeDepartment =
            intent !== "discharge" || dischargeDepartmentFilter === "All" || p.department === dischargeDepartmentFilter;

        const matchesOverviewDepartment =
            intent !== "overview" || overviewDepartmentFilter === "All" || p.department === overviewDepartmentFilter;

        return matchesIntent && matchesAdmissionDepartment &&
            matchesLabDepartment && matchesDischargeDepartment &&
            matchesOverviewDepartment;
    });
    const dischargeQueuePatients = patients.filter((p) =>
    p.discharge === selectedDischargeStatus &&
    (dischargeDepartmentFilter === "All" ||
     p.department === dischargeDepartmentFilter)
);
    const reviewPatients = () => {
        document.getElementById("patient-records")?.scrollIntoView({
            behavior: "smooth"
        });
    };

    const changeWorkspace = (nextIntent) => {
        setIntent(nextIntent);
        setDepartmentFilter("All");
        setLabDepartmentFilter("All");
        setDischargeDepartmentFilter("All");
        setOverviewDepartmentFilter("All");
        setSelectedLabPatient(null);
    };


return (
    <div className="app-shell">
        <aside className="sidebar">
            <div className="sidebar-brand">
                <h2>WebMorph</h2>
                <p>Hospital Workspace</p>
            </div>

            <p className="sidebar-label">WORKSPACES</p>

            <nav className="sidebar-nav">
                <button
                    className={intent === "overview" ? "sidebar-link active" : "sidebar-link"}
                    onClick={() => changeWorkspace("overview")}
                >
                    Overview
                </button>

                <button
                    className={intent === "admission" ? "sidebar-link active" : "sidebar-link"}
                    onClick={() => changeWorkspace("admission")}
                >
                    Patient Admission
                </button>

                <button
                    className={intent === "laboratory" ? "sidebar-link active" : "sidebar-link"}
                    onClick={() => changeWorkspace("laboratory")}
                >
                    Laboratory Tracking
                </button>

                <button
                    className={intent === "discharge" ? "sidebar-link active" : "sidebar-link"}
                    onClick={() => changeWorkspace("discharge")}
                >
                    Discharge Coordination
                </button>
            </nav>
        </aside>

        <main className={`dashboard ${intent}-workspace`}>       
                <div className="page-heading">
                <div>
                    <h1>{intent === "admission" ? "Patient Admission" :
                         intent === "laboratory" ? "Laboratory Tracking" : 
                         intent === "discharge" ? "Discharge Coordination" : 
                         "Hospital Overview"}
                    </h1>
                    <p className="workspace-description">
                        {intent === "admission" && "Review patients waiting for admission and check department-wise requirements."}
                        {intent === "laboratory" && "Monitor pending laboratory tests and track testing progress."}
                        {intent === "discharge" && "Identify delayed discharges and coordinate pending activities."}
                        {intent === "overview" && ""}
                    </p>
                    <p>{intent === "admission" ? "" :
                         intent === "laboratory" ? "" : 
                         intent === "discharge" ? "" : 
                         "Monitor overall hospital operations"}
                    </p>
                </div>
            </div>
            <CommandBar onSubmit={handleCommand} />
            {isLoading && (
             <p className="loading-message">
                Understanding your request...
             </p>
            )}
            
            {userCommand && (
                <p className="command-feedback">
                    Your request:<strong>{userCommand}</strong>
                </p>
            )}
           
<div className="workspace-layout">

{intent === "overview" && (
    <div className="overview-command-center">

        <div className="overview-welcome">
            <div>
                <span className="section-eyebrow">HOSPITAL OPERATIONS</span>
                <h2>Operational Command Centre</h2>
                <p>A unified view of hospital activity and areas requiring attention.</p>
            </div>
            <div className="overview-total">
                <span>Total Patient Records</span>
                <strong>{totalPatients}</strong>
            </div>
        </div>

        <div className="overview-main-grid">

            <section className="department-activity">
                <h3>Department Activity</h3>
                <p>Patient distribution across departments</p>

                {departmentStats.map((department) => (
                    <div className="department-row" key={department.name}>
                        <div className="department-info">
                            <span>{department.name}</span>
                            <strong>{department.count}</strong>
                        </div>
                        <div className="department-track">
                            <div
                                className="department-fill"
                                style={{
                                    width: `${totalPatients ? department.count / totalPatients * 100 : 0}%`
                                }}
                            ></div>
                        </div>
                    </div>
                ))}
            </section>

            <section className="operational-alerts">
                <h3>Needs Attention</h3>
                <p>Operational activities to monitor</p>

                <div className="alert-row">
                    <span className="alert-dot admission-dot"></span>
                    <div>
                        <strong>Waiting Admissions</strong>
                        <p>Patients awaiting admission</p>
                    </div>
                    <strong>{waitingAdmissions}</strong>
                </div>

                <div className="alert-row">
                    <span className="alert-dot laboratory-dot"></span>
                    <div>
                        <strong>Pending Lab Tests</strong>
                        <p>Tests awaiting completion</p>
                    </div>
                    <strong>{pendingtests}</strong>
                </div>

                <div className="alert-row">
                    <span className="alert-dot discharge-dot"></span>
                    <div>
                        <strong>Delayed Discharges</strong>
                        <p>Patients with delayed discharge</p>
                    </div>
                    <strong>{delayedDischarges}</strong>
                </div>
            </section>

        </div>

        <section className="overview-records">
            <div className="overview-records-heading">
                <div>
                    <h3>Patient Records</h3>
                    <p>Browse hospital records by department</p>
                </div>

                <select
                    value={overviewDepartmentFilter}
                    onChange={(e) => setOverviewDepartmentFilter(e.target.value)}
                >
                    <option value="All">All Departments</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="General Medicine">General Medicine</option>
                </select>
            </div>

            <PatientTable patients={filteredPatients} intent={intent} />
        </section>

    </div>
)}




{intent === "admission" && (
    <div className="admission-workflow">
       <div className="admission-header">
    <div>
        <span className="section-eyebrow">PATIENT INTAKE OPERATIONS</span>
        <h2>Admission Management Centre</h2>
        <p>Coordinate patient intake, review waiting cases and monitor completed admissions.</p>
    </div>

    <div className="admission-total">
        <strong>{admissionWaitingPatients.length}</strong>
        <span>Waiting Admissions</span>
    </div>
</div>

<div className="admission-toolbar">
    <h3>Department Admission Queue</h3>

    <select
        value={departmentFilter}
        onChange={(e) => setDepartmentFilter(e.target.value)}
    >
        <option value="All">All Departments</option>
        <option value="Cardiology">Cardiology</option>
        <option value="Neurology">Neurology</option>
        <option value="Orthopedics">Orthopedics</option>
        <option value="General Medicine">General Medicine</option>
    </select>
</div>
       

        <div className="workflow-summary">
            <div>
                <span>Waiting for Admission</span>
                <strong>{admissionWaitingPatients.length}</strong>
            </div>
            <div>
                <span>Successfully Admitted</span>
                <strong>{admissionAdmittedPatients.length}</strong>
            </div>
            <div>
                <span>Total in View</span>
                <strong>
                    {admissionWaitingPatients.length + admissionAdmittedPatients.length}
                </strong>
            </div>
        </div>

        <div className="workflow-board">

            <section className="workflow-column waiting-column">
                <div className="workflow-column-heading">
                    <div>
                        <span className="workflow-indicator waiting-indicator"></span>
                        <h3>Waiting</h3>
                    </div>
                    <strong>{admissionWaitingPatients.length}</strong>
                </div>

                <p className="workflow-description">Awaiting admission</p>

                {admissionWaitingPatients
                    .slice(0, showAllWaiting ? admissionWaitingPatients.length : 3)
                    .map((patient) => (
                        <div className="workflow-patient" key={patient.id}>
                            <span>{patient.id}</span>
                            <h4>{patient.name}</h4>
                            <p>{patient.department}</p>
                            <span className="workflow-status waiting">
                                Waiting for admission
                            </span>
                        </div>
                    ))}

                {admissionWaitingPatients.length === 0 && (
                    <p>No waiting patients in this department.</p>
                )}

                {admissionWaitingPatients.length > 3 && (
                    <button
                        className="show-more-btn"
                        onClick={() => setShowAllWaiting(!showAllWaiting)}
                    >
                        {showAllWaiting ? "Show less ▲" : "Show more ▼"}
                    </button>
                )}
            </section>

            <section className="workflow-column admitted-column">
                <div className="workflow-column-heading">
                    <div>
                        <span className="workflow-indicator admitted-indicator"></span>
                        <h3>Admitted</h3>
                    </div>
                    <strong>{admissionAdmittedPatients.length}</strong>
                </div>

                <p className="workflow-description">Admission completed</p>

                {admissionAdmittedPatients
                    .slice(0, showAllAdmitted ? admissionAdmittedPatients.length : 3)
                    .map((patient) => (
                        <div className="workflow-patient" key={patient.id}>
                            <span>{patient.id}</span>
                            <h4>{patient.name}</h4>
                            <p>{patient.department}</p>
                            <span className="workflow-status admitted">
                                Admitted
                            </span>
                        </div>
                    ))}

                {admissionAdmittedPatients.length === 0 && (
                    <p>No admitted patients in this department.</p>
                )}

                {admissionAdmittedPatients.length > 3 && (
                    <button
                        className="show-more-btn"
                        onClick={() => setShowAllAdmitted(!showAllAdmitted)}
                    >
                        {showAllAdmitted ? "Show less ▲" : "Show more ▼"}
                    </button>
                )}
            </section>

        </div>
    </div>
)}


{intent === "laboratory" && (
    <div className="lab-console">
        <div className="lab-header">
            <div>
                <span className="section-eyebrow">LABORATORY OPERATIONS</span>
                <h2>Test Processing Desk</h2>
                <p>Manage pending tests by department and assigned time.</p>
            </div>
            <div className="lab-pending-count">
                <strong>{patients.filter(p => p.test === "Pending").length}</strong>
                <span>Pending Tests</span>
            </div>
        </div>

        <div className="lab-department-tabs">
            {labDepartments.map((department) => {
                const count = patients.filter(
                    p => p.department === department && p.test === "Pending"
                ).length;

                return (
                    <button
                        key={department}
                        className={selectedLabDepartment === department ? "active" : ""}
                        onClick={() => {
                            setSelectedLabDepartment(department);
                            setSelectedLabPatient(null);
                        }}
                    >
                        <span>{department}</span>
                        <strong>{count}</strong>
                    </button>
                );
            })}
        </div>

        <div className="lab-queue-panel">
            <div className="lab-queue-heading">
                <div>
                    <h3>{selectedLabDepartment} Queue</h3>
                    <p>Pending tests arranged by assigned time</p>
                </div>
                <span>{selectedLabPatients.length} Patients</span>
            </div>

            {selectedLabPatients.length === 0 ? (
                <p>No pending tests in this department.</p>
            ) : (
                <div className="lab-queue-list">
                    {selectedLabPatients.map((patient, index) => (
                        <div
                            className={`lab-queue-row ${selectedLabPatient?.id === patient.id ? "selected" : ""}`}
                            key={patient.id}
                            onClick={() => setSelectedLabPatient(patient)}
                        >
                            <div className="lab-queue-number">
                                {String(index + 1).padStart(2, "0")}
                            </div>
                            <div className="lab-patient-info">
                                <strong>{patient.name}</strong>
                                <span>{patient.id} · {patient.testName}</span>
                            </div>
                            <div className="lab-time">
                                <strong>{patient.testTime}</strong>
                                <span>Assigned time</span>
                            </div>
                            <span className={`lab-priority ${patient.priority.toLowerCase()}`}>
                                {patient.priority}
                            </span>
                            <span className="lab-status">Pending</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    </div>
)}


{intent === "discharge" && (
    <div className="discharge-console">
        <div className="discharge-header">
            <div>
                <span className="section-eyebrow">PATIENT EXIT MANAGEMENT</span>
                <h2>Discharge Command Centre</h2>
                <p>Review discharge cases and monitor patient readiness.</p>
            </div>
            <div className="discharge-total">
                <strong>{dischargeQueuePatients.length}</strong>
                <span>{selectedDischargeStatus} Patients</span>
            </div>
        </div>

        <div className="discharge-summary">
            <div
                className={selectedDischargeStatus === "Delayed" ? "active" : ""}
                onClick={() => {
                    setSelectedDischargeStatus("Delayed");
                    setSelectedDischargePatient(null);
                }}
            >
                <span>Delayed</span>
                <strong>{patients.filter(p => p.discharge === "Delayed" && (dischargeDepartmentFilter === "All" || p.department === dischargeDepartmentFilter)).length}</strong>
            </div>

            <div
                className={selectedDischargeStatus === "Pending" ? "active" : ""}
                onClick={() => {
                    setSelectedDischargeStatus("Pending");
                    setSelectedDischargePatient(null);
                }}
            >
                <span>Pending</span>
                <strong>{patients.filter(p => p.discharge === "Pending" && (dischargeDepartmentFilter === "All" || p.department === dischargeDepartmentFilter)).length}</strong>
            </div>

            <div
                className={selectedDischargeStatus === "Not Ready" ? "active" : ""}
                onClick={() => {
                    setSelectedDischargeStatus("Not Ready");
                    setSelectedDischargePatient(null);
                }}
            >
                <span>Not Ready</span>
                <strong>{patients.filter(p => p.discharge === "Not Ready" && (dischargeDepartmentFilter === "All" || p.department === dischargeDepartmentFilter)).length}</strong>
            </div>
        </div>

        <div className="discharge-toolbar">
            <div>
                <h3>{selectedDischargeStatus} Discharge Queue</h3>
                <p>Select a patient to review their discharge details.</p>
            </div>

            <select
                value={dischargeDepartmentFilter}
                onChange={(e) => {
                    setDischargeDepartmentFilter(e.target.value);
                    setSelectedDischargePatient(null);
                }}
            >
                <option value="All">All Departments</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Neurology">Neurology</option>
                <option value="Orthopedics">Orthopedics</option>
                <option value="General Medicine">General Medicine</option>
            </select>
        </div>

        <div className="discharge-work-area">
            <div className="discharge-queue">
                {dischargeQueuePatients.length === 0 ? (
                    <p>No {selectedDischargeStatus.toLowerCase()} discharge patients in this department.</p>
                ) : (
                    dischargeQueuePatients.map((patient) => (
                        <div
                            key={patient.id}
                            className={`discharge-patient ${selectedDischargePatient?.id === patient.id ? "selected" : ""}`}
                            onClick={() => setSelectedDischargePatient(patient)}
                        >
                            <div>
                                <strong>{patient.name}</strong>
                                <span>{patient.id} · {patient.department}</span>
                            </div>
                            <span className="discharge-delayed">{patient.discharge}</span>
                        </div>
                    ))
                )}
            </div>

            <div className="discharge-review">
                {selectedDischargePatient &&
                dischargeQueuePatients.some(p => p.id === selectedDischargePatient.id) ? (
                    <>
                        <span className="section-eyebrow">PATIENT REVIEW</span>
                        <h3>{selectedDischargePatient.name}</h3>
                        <p>{selectedDischargePatient.id} · {selectedDischargePatient.department}</p>

                        <div className="discharge-detail">
                            <span>Admission Status</span>
                            <strong>{selectedDischargePatient.admission}</strong>
                        </div>

                        <div className="discharge-detail">
                            <span>Laboratory Test</span>
                            <strong>{selectedDischargePatient.testName}</strong>
                        </div>

                        <div className="discharge-detail">
                            <span>Test Status</span>
                            <strong>{selectedDischargePatient.test}</strong>
                        </div>

                        <div className="discharge-detail">
                            <span>Discharge Status</span>
                            <strong className="discharge-delayed">
                                {selectedDischargePatient.discharge}
                            </strong>
                        </div>
                    </>
                ) : (
                    <div className="discharge-empty">
                        <h3>Patient Review</h3>
                        <p>Select a patient from the queue to view their discharge information.</p>
                    </div>
                )}
            </div>
        </div>
    </div>
)}




</div>

        
        </main>

    </div>       
    );
}
export default Dashboard; 
