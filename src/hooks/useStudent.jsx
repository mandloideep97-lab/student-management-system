import { useEffect, useState } from "react";
import initialStudents from "../data/student.json";
const STORAGE_KEY = "students";

function getStudents() {
  const savedStudents = localStorage.getItem(STORAGE_KEY);

  if (savedStudents) {
    try {
      const parsed = JSON.parse(savedStudents);
      return Array.isArray(parsed) ? parsed : initialStudents;
    } catch {
      return initialStudents;
    }
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialStudents));

  return initialStudents;
}

export default function useStudents() {
  const [students, setStudents] = useState(getStudents);

  useEffect(() => {
    const updateStudents = () => {
      setStudents(getStudents());
    };

    window.addEventListener("studentsUpdated", updateStudents);

    return () => {
      window.removeEventListener("studentsUpdated", updateStudents);
    };
  }, []);

  const saveStudents = (updatedStudents) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedStudents));

    setStudents(updatedStudents);

    window.dispatchEvent(new Event("studentsUpdated"));
  };

  const addStudent = (student) => {
    const newStudent = {
      ...student,
      id: crypto.randomUUID(),
    };

    saveStudents([...students, newStudent]);
  };

  const updateStudent = (id, updatedData) => {
    const updatedStudents = students.map((student) =>
      student.id === id ? { ...student, ...updatedData } : student,
    );

    saveStudents(updatedStudents);
  };

  const deleteStudent = (id) => {
    const updatedStudents = students.filter((student) => student.id !== id);

    saveStudents(updatedStudents);
  };

  const getStudentById = (id) => {
    return students.find((student) => student.id === id);
  };

  return {
    students,
    addStudent,
    updateStudent,
    deleteStudent,
    getStudentById,
  };
}
