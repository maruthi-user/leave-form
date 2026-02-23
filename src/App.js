import React, { useState, useEffect } from "react";
import "./App.css";

/* ================= LOGIN FORM ================= */
function LoginForm({ onLogin }) {
  const [credentials, setCredentials] = useState({
    name: "",
    employeeId: "",
    password: ""
  });

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const validatePassword = (password) => {
    const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/;
    return regex.test(password);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const { name, employeeId, password } = credentials;

    let errors = [];

    if (!name) errors.push("Name is required");
    if (!employeeId) errors.push("Employee ID is required");

    if (!password) {
      errors.push("Password is required");
    } else if (!validatePassword(password)) {
      errors.push(
        "Password must contain one uppercase letter, one number and one special character"
      );
    }

    if (errors.length > 0) {
      alert(errors.join("\n"));
      return;
    }

    onLogin(credentials);
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>

      <input
        name="name"
        placeholder="Name"
        value={credentials.name}
        onChange={handleChange}
      />

      <input
        name="employeeId"
        placeholder="Employee ID"
        value={credentials.employeeId}
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={credentials.password}
        onChange={handleChange}
      />

      <button type="submit">Login</button>
    </form>
  );
}

/* ================= LEAVE FORM ================= */
function LeaveApplicationForm({
  user,
  onSubmit,
  editingData,
  onUpdate,
  onCancelEdit
}) {
  const [formData, setFormData] = useState({
    name: user.name,
    employeeId: user.employeeId,
    fromDate: "",
    toDate: "",
    leaveType: "PL",
    reason: ""
  });

  useEffect(() => {
    if (editingData) {
      setFormData(editingData);
    }
  }, [editingData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let errors = [];

    if (!formData.fromDate) errors.push("From Date is required");
    if (!formData.toDate) errors.push("To Date is required");
    if (!formData.leaveType) errors.push("Leave Type is required");
    if (!formData.reason) errors.push("Reason is required");

    if (errors.length > 0) {
      alert(errors.join("\n"));
      return;
    }

    editingData ? onUpdate(formData) : onSubmit(formData);

    setFormData({
      ...formData,
      fromDate: "",
      toDate: "",
      reason: ""
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Leave Application</h2>

      <p><b>Name:</b> {formData.name}</p>
      <p><b>Employee ID:</b> {formData.employeeId}</p>

      {/* FROM & TO SIDE BY SIDE */}
      <div style={{ display: "flex", gap: "10px" }}>
        <div>
          <label>From</label>
          <input
            type="date"
            name="fromDate"
            value={formData.fromDate}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>To</label>
          <input
            type="date"
            name="toDate"
            value={formData.toDate}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* LEAVE TYPE */}
      <div style={{ marginTop: "10px" }}>
        <label>
          <input
            type="radio"
            name="leaveType"
            value="PL"
            checked={formData.leaveType === "PL"}
            onChange={handleChange}
          />
          PL
        </label>

        <label style={{ marginLeft: "10px" }}>
          <input
            type="radio"
            name="leaveType"
            value="CL"
            checked={formData.leaveType === "CL"}
            onChange={handleChange}
          />
          CL
        </label>
      </div>

      <textarea
        name="reason"
        placeholder="Reason"
        value={formData.reason}
        onChange={handleChange}
      />

      <button type="submit">
        {editingData ? "Update" : "Submit"}
      </button>

      {editingData && (
        <button type="button" onClick={onCancelEdit}>
          Cancel
        </button>
      )}
    </form>
  );
}

/* ================= LEAVE TABLE ================= */
function LeaveTable({ applications, onEdit, onDelete }) {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Emp ID</th>
          <th>From</th>
          <th>To</th>
          <th>Reason</th>
          <th>Type</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {applications.map((app, index) => (
          <tr key={index}>
            <td>{app.name}</td>
            <td>{app.employeeId}</td>
            <td>{app.fromDate}</td>
            <td>{app.toDate}</td>
            <td>{app.reason}</td>
            <td>{app.leaveType}</td>
            <td>
              <button onClick={() => onEdit(index)}>Edit</button>
              <button onClick={() => onDelete(index)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ================= MAIN APP ================= */
export default function App() {
  const [user, setUser] = useState(null);
  const [allApplications, setAllApplications] = useState({});
  const [editingIndex, setEditingIndex] = useState(null);

  const handleLogin = (credentials) => {
    setUser(credentials);
    if (!allApplications[credentials.employeeId]) {
      setAllApplications({
        ...allApplications,
        [credentials.employeeId]: []
      });
    }
  };

  const handleSubmit = (data) => {
    const userApps = allApplications[user.employeeId] || [];
    setAllApplications({
      ...allApplications,
      [user.employeeId]: [...userApps, data]
    });
  };

  const handleDelete = (index) => {
    const updated = allApplications[user.employeeId].filter(
      (_, i) => i !== index
    );
    setAllApplications({
      ...allApplications,
      [user.employeeId]: updated
    });
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
  };

  const handleUpdate = (data) => {
    const apps = [...allApplications[user.employeeId]];
    apps[editingIndex] = data;
    setAllApplications({
      ...allApplications,
      [user.employeeId]: apps
    });
    setEditingIndex(null);
  };

  const handleSwitchUser = () => {
    setUser(null);
    setEditingIndex(null);
  };

  const currentUserApps = user
    ? allApplications[user.employeeId] || []
    : [];

  return (
    <div>
      {!user ? (
        <LoginForm onLogin={handleLogin} />
      ) : (
        <>
          <h1>Welcome {user.name}</h1>

          <button onClick={handleSwitchUser}>
            Switch User
          </button>

          <LeaveApplicationForm
            user={user}
            onSubmit={handleSubmit}
            editingData={
              editingIndex !== null
                ? currentUserApps[editingIndex]
                : null
            }
            onUpdate={handleUpdate}
            onCancelEdit={() => setEditingIndex(null)}
          />

          <LeaveTable
            applications={currentUserApps}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </>
      )}
    </div>
  );
}