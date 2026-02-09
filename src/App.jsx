import { useState, useEffect } from "react";

function App() {
  // LOAD from localStorage safely
  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem("jobs");
    return saved ? JSON.parse(saved) : [];
  });

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [filter, setFilter] = useState("All");

  // SAVE whenever jobs change
  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const addJob = () => {
    if (!company || !role) return;

    const newJob = {
      id: Date.now(),
      company,
      role,
      status
    };

    setJobs(prev => [...prev, newJob]);

    setCompany("");
    setRole("");
  };

  const deleteJob = (id) => {
    setJobs(prev => prev.filter(j => j.id !== id));
  };

  const filteredJobs =
    filter === "All"
      ? jobs
      : jobs.filter(j => j.status === filter);

  return (
    <div className="app">
      <h1>Job Application Tracker</h1>
      <p className="subtitle">
        Track and manage your job application easily
      </p>
      <h3>Add Job</h3>

      <input
        placeholder="Company"
        value={company}
        onChange={e => setCompany(e.target.value)}
      />

      <input
        placeholder="Role"
        value={role}
        onChange={e => setRole(e.target.value)}
      />

      <select
        value={status}
        onChange={e => setStatus(e.target.value)}
      >
        <option>Applied</option>
        <option>Interview</option>
        <option>Rejected</option>
        <option>Offer</option>
      </select>

      <button className="add-btn" onClick={addJob}>Add Application</button>

      <h3>Filter</h3>

      <select onChange={e => setFilter(e.target.value)}>
        <option>All</option>
        <option>Applied</option>
        <option>Interview</option>
        <option>Rejected</option>
        <option>Offer</option>
      </select>

      <h3>Applications</h3>

      {filteredJobs.map(job => (
        <div className="job-card" key={job.id}>
          <div>
            <strong>{job.company}</strong><br />
            {job.role}-{job.status}
          </div>
  
          <button className="delete-btn" onClick={() => deleteJob(job.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;