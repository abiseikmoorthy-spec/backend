import { useState, useEffect, useRef } from "react";


function App() {
  const [students, setStudents] = useState(() => {
    return JSON.parse(localStorage.getItem("students")) || [];
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    course: "",
  });

  const [editId, setEditId] = useState(null);

  const nameRef = useRef(null);

  // Save data in LocalStorage
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Add or Update student
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.age ||
      !formData.course.trim()
    ) {
      alert("Please fill all fields");
      return;
    }

    if (Number(formData.age) <= 0) {
      alert("Age must be greater than 0");
      return;
    }

    if (editId !== null) {
      setStudents(
        students.map((student) =>
          student.id === editId
            ? { ...formData, id: editId }
            : student
        )
      );

      setEditId(null);
    } else {
      const newStudent = {
        ...formData,
        id: Date.now(),
      };

      setStudents([...students, newStudent]);
    }

    setFormData({
      name: "",
      email: "",
      age: "",
      course: "",
    });

    nameRef.current.focus();
  };

  // Edit student
  const handleEdit = (student) => {
    setFormData({
      name: student.name,
      email: student.email,
      age: student.age,
      course: student.course,
    });

    setEditId(student.id);
    nameRef.current.focus();
  };

  // Delete student
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      setStudents(
        students.filter((student) => student.id !== id)
      );
    }
  };

  // Cancel edit
  const handleCancel = () => {
    setEditId(null);

    setFormData({
      name: "",
      email: "",
      age: "",
      course: "",
    });

    nameRef.current.focus();
  };

  return (
    <div>
      <h1>Student Management System</h1>

      <form onSubmit={handleSubmit}>
        <input
          ref={nameRef}
          type="text"
          name="name"
          placeholder="Student Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
        />

        <input
          type="text"
          name="course"
          placeholder="Course"
          value={formData.course}
          onChange={handleChange}
        />

        <button type="submit">
          {editId !== null ? "Update Student" : "Add Student"}
        </button>

        {editId !== null && (
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </form>

      <h2>Total Students: {students.length}</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="5">No Students Found</td>
            </tr>
          ) : (
            students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.age}</td>
                <td>{student.course}</td>

                <td>
                  <button
                    type="button"
                    onClick={() => handleEdit(student)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(student.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
