
import { useState, useEffect } from "react";
import { db } from "./firebase";
import { ref, push, onValue, remove, update } from "firebase/database";

function StudentForm() {
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [className, setClassName] = useState("");
  const [email, setEmail] = useState("");
  const [address,setaddress] = useState("");
  const [age,setage] =useState("");
  const [mobileno,setmobileno] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Students data
  const [students, setStudents] = useState([]);

  // 🔹 Editing state
  const [editId, setEditId] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!name.trim()) {
      setError("❌ Name cannot be empty!");
      setSuccess("");
      return;
    }
    if (!roll.trim() || isNaN(roll)) {
      setError("❌ Please enter a valid Roll Number (numbers only)!");
      setSuccess("");
      return;
    }
    if (!className.trim()) {
      setError("❌ Class cannot be empty!");
      setSuccess("");
      return;
    }
    if (!email.includes("@")) {
      setError("❌ Please enter a valid Email!");
      setSuccess("");
      return;
    }
    if (!address.trim()){
      setError("❌ address cannot be empty!");
      setSuccess("");
      return;
    }
    if (!age.trim()) {
      setError("❌ Age cannot be declared!");
      setSuccess("");
      return;
    }
    if (!/^\d{10}$/.test(mobileno)) {
       setError("❌ Enter valid 10 digit mobile number!");
       setSuccess("");
       return;
    }

    try {
      if (editId) {
        // 🔹 Update existing student
        await update(ref(db, "students/" + editId), {
          name, roll, className, email, address, age, mobileno
        });
        setSuccess("✅ Student information updated successfully!");
        setEditId(null);
      } else {
        // 🔹 Add new student
        await push(ref(db, "students"), { name, roll, className, email, address, age, mobileno });
        setSuccess("✅ Student information saved successfully!");
      }

      setError("");
      setName("");
      setRoll("");
      setClassName("");
      setEmail("");
      setaddress("");
      setage("");
      setmobileno("");
    } catch (err) {
      console.error("Error:", err);
      setError("❌ Error saving data!");
      setSuccess("");
    }
  };

  // 🔹 onValue listener
  useEffect(() => {
    const studentsRef = ref(db, "students");
    onValue(studentsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const studentList = Object.entries(data).map(([id, details]) => ({
          id,
          ...details,
        }));
        setStudents(studentList);
      } else {
        setStudents([]);
      }
    });
  }, []);

  // 🔹 Delete student
  const handleDelete = (id) => {
    remove(ref(db, "students/" + id));
  };

  // 🔹 Edit student
  const handleEdit = (student) => {
    setName(student.name);
    setRoll(student.roll);
    setClassName(student.className);
    setEmail(student.email);
    setaddress(student.address);
    setage(student.age);
    setmobileno(student.mobileno);
    setEditId(student.id);
  };

  // Styles
  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#bfdbfe",
    padding: "20px"
  };

  const formStyle = {
    backgroundColor: "#ffffff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
    width: "350px",
    textAlign: "center",
    border: "2px solid #3b82f6",
    marginBottom: "30px"
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    border: "1px solid #3b82f6",
    borderRadius: "6px",
    outline: "none",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
  };

  const errorStyle = { color: "red", fontSize: "14px", marginBottom: "10px" };
  const successStyle = { color: "green", fontSize: "14px", marginBottom: "10px" };

  const tableStyle = {
    borderCollapse: "collapse",
    width: "90%",
    backgroundColor: "white",
    border: "2px solid #3b82f6",
  };

  const thtdStyle = {
    border: "1px solid #3b82f6",
    padding: "8px",
    textAlign: "center",
  };

  const actionBtn = {
    padding: "5px 10px",
    margin: "2px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold"
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2 style={{ marginBottom: "20px", color: "#1e3a8a" }}>
          {editId ? "Update Student Info" : "Student Information Form"}
        </h2>

        {error && <p style={errorStyle}>{error}</p>}
        {success && <p style={successStyle}>{success}</p>}

        <input type="text" placeholder="Enter Name" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle}/>
        <input type="text" placeholder="Enter Roll No" value={roll} onChange={(e) => setRoll(e.target.value)} style={inputStyle}/>
        <input type="text" placeholder="Enter Class" value={className} onChange={(e) => setClassName(e.target.value)} style={inputStyle}/>
        <input type="email" placeholder="Enter Email" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle}/>
        <input type="text" placeholder="Enter Address" value={address} onChange={(e)=> setaddress(e.target.value)} style={inputStyle}/>
        <input type="number" placeholder="Enter your Age" value={age} onChange={(e)=> setage(e.target.value)} style={inputStyle}/>
        <input type="tel" placeholder="Enter mobile number" value={mobileno} onChange={(e)=> setmobileno(e.target.value)} style={inputStyle}/>

        <button type="submit" style={buttonStyle}>
          {editId ? "Update Student" : "Save Student Info"}
        </button>
      </form>

      {/* Table */}
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thtdStyle}>Name</th>
            <th style={thtdStyle}>Roll</th>
            <th style={thtdStyle}>Class</th>
            <th style={thtdStyle}>Email</th>
            <th style={thtdStyle}>Address</th>
            <th style={thtdStyle}>Age</th>
            <th style={thtdStyle}>Mobile</th>
            <th style={thtdStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((stu) => (
            <tr key={stu.id}>
              <td style={thtdStyle}>{stu.name}</td>
              <td style={thtdStyle}>{stu.roll}</td>
              <td style={thtdStyle}>{stu.className}</td>
              <td style={thtdStyle}>{stu.email}</td>
              <td style={thtdStyle}>{stu.address}</td>
              <td style={thtdStyle}>{stu.age}</td>
              <td style={thtdStyle}>{stu.mobileno}</td>
              <td style={thtdStyle}>
                <button 
                  style={{ ...actionBtn, backgroundColor: "#22c55e", color: "white" }}
                  onClick={() => handleEdit(stu)}
                >
                  Edit
                </button>
                <button 
                  style={{ ...actionBtn, backgroundColor: "#ef4444", color: "white" }}
                  onClick={() => handleDelete(stu.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentForm;
