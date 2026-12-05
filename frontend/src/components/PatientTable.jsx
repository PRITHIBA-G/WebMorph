
function StatusBadge({ status }) {
  const colors = {
    Waiting: "waiting",
    Pending: "pending",
    Delayed: "delayed",
    Completed: "completed",
    Admitted: "admitted",
    "Not Ready": "not-ready"
  };

  return (
    <span className={`status-badge ${colors[status] || ""}`}>
      {status}
    </span>
  );
}


function PatientTable({ patients, intent }) {
  const columns =
    intent === "admission"
      ? ["Patient ID", "Name", "Department", "Admission Status"]
      : intent === "laboratory"
      ? ["Patient ID", "Name", "Department", "Test Status"]
      : intent === "discharge"
      ? ["Patient ID", "Name", "Department", "Discharge Status"]
      : ["Patient ID", "Name", "Department", "Admission", "Lab Tests", "Discharge"];

  return (
    <div className="table-container" id="patient-records">
      <h3>
        {intent === "admission" ? "Waiting Admissions" :
         intent === "laboratory" ? "Pending Laboratory Tests" :
         intent === "discharge" ? "Delayed Discharges" :
         "Recent Patient Records"}
      </h3>
      <p className="record-count">
        {patients.length} patients found
      </p>
      <table>
        <thead>
          <tr>
            {columns.map((column) => <th key={column}>{column}</th>)}
          </tr>
        </thead>
        <tbody>


            {patients.length === 0 ? (
              <tr>
              <td colSpan={columns.length} className="empty-message">
               No patients found for this task.
              </td>
              </tr>
            ) : (
            patients.map((p) => (
              <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.department}</td>
              {intent === "admission" && <td><StatusBadge status={p.admission} /></td>}
              {intent === "laboratory" && <td><StatusBadge status={p.test} /></td>}
              {intent === "discharge" && <td><StatusBadge status={p.discharge} /></td>}
              {intent === "overview" && <>
              <td><StatusBadge status={p.admission} /></td>
              <td><StatusBadge status={p.test} /></td>
              <td><StatusBadge status={p.discharge} /></td>
              </>}
              </tr>
            ))
            
        )}
       </tbody>

      </table>
    </div>
  );
}

export default PatientTable;
