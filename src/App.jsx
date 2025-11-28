import { useState } from "react";

function App() {
  const [students, setStudents] = useState([
    { name: "Rahul", subject: "Maths", marks: 85 },
    { name: "Sneha", subject: "Science", marks: 92 },
    { name: "Arjun", subject: "English", marks: 78 },
    { name: "Meera", subject: "Maths", marks: 89 },
    { name: "Kiran", subject: "Science", marks: 67 }
  ]);

  const [form, setForm] = useState({ name: "", subject: "", marks: "" });

  const updateForm = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const addStudent = () => {
    if (!form.name || !form.subject || !form.marks) {
      alert("Please fill all fields");
      return;
    }

    setStudents([...students, { ...form, marks: parseInt(form.marks) }]);
    setForm({ name: "", subject: "", marks: "" });
  };

  const sortBy = (key) => {
    const sorted = [...students].sort((a, b) => {
      if (typeof a[key] === "string") return a[key].localeCompare(b[key]);
      return a[key] - b[key];
    });
    setStudents(sorted);
  };

  const filterBySubject = (subject) => {
    if (!subject) return setStudents([...students]);

    const filtered = students.filter(
      (s) => s.subject.toLowerCase() === subject.toLowerCase()
    );
    setStudents(filtered);
  };

  const filterByMarks = (min, max) => {
    const filtered = students.filter(
      (s) => s.marks >= min && s.marks <= max
    );
    setStudents(filtered);
  };

  const resetFilters = () => {
    setStudents([
      { name: "Rahul", subject: "Maths", marks: 85 },
      { name: "Sneha", subject: "Science", marks: 92 },
      { name: "Arjun", subject: "English", marks: 78 },
      { name: "Meera", subject: "Maths", marks: 89 },
      { name: "Kiran", subject: "Science", marks: 67 }
    ]);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Student Marks Table</h2>

      {/* Add Student */}
      <h3>Add Student</h3>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => updateForm("name", e.target.value)}
      />
      <input
        placeholder="Subject"
        value={form.subject}
        onChange={(e) => updateForm("subject", e.target.value)}
      />
      <input
        placeholder="Marks"
        type="number"
        value={form.marks}
        onChange={(e) => updateForm("marks", e.target.value)}
      />
      <button onClick={addStudent}>Add</button>

      {/* Filters */}
      <h3>Filters</h3>
      <input
        placeholder="Filter by Subject"
        onChange={(e) => filterBySubject(e.target.value)}
      />
      <br />
      <input id="min" type="number" placeholder="Min Marks" />
      <input id="max" type="number" placeholder="Max Marks" />
      <button
        onClick={() =>
          filterByMarks(
            parseInt(document.getElementById("min").value),
            parseInt(document.getElementById("max").value)
          )
        }
      >
        Apply
      </button>
      <button onClick={resetFilters}>Reset</button>

      {/* Table */}
      <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th onClick={() => sortBy("name")}>Name ⬍</th>
            <th onClick={() => sortBy("subject")}>Subject ⬍</th>
            <th onClick={() => sortBy("marks")}>Marks ⬍</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, index) => (
            <tr key={index}>
              <td>{s.name}</td>
              <td>{s.subject}</td>
              <td>{s.marks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;