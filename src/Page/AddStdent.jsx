import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import useStudents from "../hooks/useStudent";
function AddStudent() {
  const { id } = useParams();

  const navigate = useNavigate();

  const { students, addStudent, updateStudent } = useStudents();

  const existingStudent = id
    ? students.find((student) => student.id === id)
    : null;

  const [formData, setFormData] = useState({
    name: existingStudent?.name || "",
    email: existingStudent?.email || "",
    course: existingStudent?.course || "",
    age: existingStudent?.age || "",
    phone: existingStudent?.phone || "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.course.trim() ||
      !formData.age ||
      !formData.phone.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (Number(formData.age) < 1 || Number(formData.age) > 120) {
      setError("Please enter a valid age.");
      return;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      setError("Phone number must contain 10 digits.");
      return;
    }

    if (id) {
      if (!existingStudent) {
        setError("Student not found.");
        return;
      }

      updateStudent(id, {
        ...formData,
        age: Number(formData.age),
      });

      navigate(`/students/${id}`);
    } else {
      addStudent({
        ...formData,
        age: Number(formData.age),
      });

      navigate("/students");
    }
  };

  if (id && !existingStudent) {
    return <h2>Student not found!</h2>;
  }

  return (
    <div className="container">
      <h1>{id ? "Edit Student" : "Add Student"}</h1>

      <form onSubmit={handleSubmit} className="student-form">
        {error && <p className="error-message">{error}</p>}

        <label>Student Name</label>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter student name"
        />

        <label>Email</label>

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter email"
        />

        <label>Course</label>

        <input
          type="text"
          name="course"
          value={formData.course}
          onChange={handleChange}
          placeholder="Enter course"
        />

        <label>Age</label>

        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
          placeholder="Enter age"
        />

        <label>Phone</label>

        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter 10 digit phone number"
        />

        <button type="submit">{id ? "Update Student" : "Add Student"}</button>
      </form>
    </div>
  );
}

export default AddStudent;
