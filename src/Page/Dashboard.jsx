import { Link } from "react-router-dom";
import useStudents from "../hooks/useStudent";
function Dashboard() {
  const { students } = useStudents();

  const totalStudents = students.length;

  const totalCourses = new Set(students.map((student) => student.course)).size;

  const averageAge =
    totalStudents > 0
      ? (
          students.reduce((total, student) => total + Number(student.age), 0) /
          totalStudents
        ).toFixed(1)
      : 0;

  return (
    <div className="container">
      <h1>Student Dashboard</h1>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>{totalStudents}</h2>
          <p>Total Students</p>
        </div>

        <div className="dashboard-card">
          <h2>{totalCourses}</h2>
          <p>Total Courses</p>
        </div>

        <div className="dashboard-card">
          <h2>{averageAge}</h2>
          <p>Average Age</p>
        </div>
      </div>

      <Link to="/students" className="main-button">
        View All Students
      </Link>

      <Link to="/add-student" className="main-button">
        Add New Student
      </Link>
    </div>
  );
}

export default Dashboard;
