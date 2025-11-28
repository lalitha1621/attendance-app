import React, { useReducer } from "react";
import AttendanceTable from "./AttendanceTable";

const initialStudents = [
  { id: 1, name: "Student 1", status: "none" },
  { id: 2, name: "Student 2", status: "none" },
  { id: 3, name: "Student 3", status: "none" }
];

function attendanceReducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map(s =>
        s.id === action.id ? { ...s, status: "Present" } : s
      );

    case "MARK_ABSENT":
      return state.map(s =>
        s.id === action.id ? { ...s, status: "Absent" } : s
      );

    case "RESET":
      return initialStudents;

    default:
      return state;
  }
}

export default function App() {
  const [students, dispatch] = useReducer(attendanceReducer, initialStudents);

  return (
    <div style={{ padding: 20 }}>
      <h2>Classroom Attendance Manager (useReducer)</h2>

      <AttendanceTable students={students} dispatch={dispatch} />

      <button
        onClick={() => dispatch({ type: "RESET" })}
        style={{
          marginTop: 20,
          padding: "8px 16px",
          background: "red",
          color: "#fff",
          border: "none",
          cursor: "pointer"
        }}
      >
        Reset Attendance
      </button>
    </div>
  );
}
