import { useState } from "react";
import useStudents from "../hooks/useStudent";
import StudentCard from "../components/StudentCard";
import SearchBar from "../components/SearchBar";

function StudentList() {
  const { students, deleteStudent } = useStudents();

  const [search, setSearch] = useState("");

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?",
    );

    if (confirmDelete) {
      deleteStudent(id);
    }
  };

  return (
    <div className="container">
      <h1>Student List</h1>

      <SearchBar search={search} setSearch={setSearch} />

      <div className="student-grid">
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onDelete={handleDelete}
            />
          ))
        ) : (
          <p>No students found.</p>
        )}
      </div>
    </div>
  );
}

export default StudentList;
