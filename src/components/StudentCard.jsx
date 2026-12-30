import { Link } from "react-router-dom";

function StudentCard({ student, onDelete }) {
  return (
    <div className="student-card">
      <h3>{student.name}</h3>

      <p>Email: {student.email}</p>

      <p>Course: {student.course}</p>

      <p>Age: {student.age}</p>

      <div className="card-actions">
        <Link to={`/students/${student.id}`}>View Details</Link>

        <Link to={`/students/${student.id}/edit`}>Edit</Link>

        <button onClick={() => onDelete(student.id)}>Delete</button>
      </div>
    </div>
  );
}

export default StudentCard;
