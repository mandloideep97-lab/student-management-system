import { Link, useParams } from "react-router-dom";
import useStudents from "../hooks/useStudent";
import ErrorMessage from "../components/ErrorMessege";

function StudentDetail() {
  const { id } = useParams();

  const { getStudentById } = useStudents();

  const student = getStudentById(id);

  if (!student) {
    return <ErrorMessage message="Student not found!" />;
  }

  return (
    <div className="container">
      <h1>Student Details</h1>

      <div className="detail-card">
        <h2>{student.name}</h2>

        <p>
          <strong>ID:</strong> {student.id}
        </p>

        <p>
          <strong>Email:</strong> {student.email}
        </p>

        <p>
          <strong>Course:</strong> {student.course}
        </p>

        <p>
          <strong>Age:</strong> {student.age}
        </p>

        <p>
          <strong>Phone:</strong> {student.phone}
        </p>

        <Link to={`/students/${student.id}/edit`}>Edit Student</Link>
      </div>
    </div>
  );
}

export default StudentDetail;
