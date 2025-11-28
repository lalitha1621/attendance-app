import React from "react";

export default function AttendanceTable({ students, dispatch }) {
  return (
    <table border="1" cellPadding="10" style={{ width: "100%", marginTop: 20 }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Status</th>
          <th>Mark Present</th>
          <th>Mark Absent</th>
        </tr>
      </thead>

      <tbody>
        {students.map((s) => (
          <tr key={s.id}>
            <td>{s.id}</td>
            <td>{s.name}</td>
            <td>{s.status}</td>

            <td>
              <button onClick={() => dispatch({ type: "MARK_PRESENT", id: s.id })}>
                Present
              </button>
            </td>

            <td>
              <button onClick={() => dispatch({ type: "MARK_ABSENT", id: s.id })}>
                Absent
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
