"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Student = {
  id: string;
  full_name: string | null;
  email: string | null;
  created_at: string;
  english_level: string | null;
  training_program: string | null;
  enrollment_status: string;
};

type StudentsListProps = {
  students: Student[];
};

export default function StudentsList({ students }: StudentsListProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();

    return students.filter((student) => {
      const name = student.full_name?.toLowerCase() ?? "";
      const email = student.email?.toLowerCase() ?? "";
      const program = student.training_program?.toLowerCase() ?? "";

      const matchesSearch =
        !query ||
        name.includes(query) ||
        email.includes(query) ||
        program.includes(query);

      const matchesStatus =
        statusFilter === "all" ||
        student.enrollment_status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [students, search, statusFilter]);

  return (
    <>
      <div style={{ marginBottom: "22px" }}>
        <label
          htmlFor="student-search"
          style={{
            display: "block",
            color: "#10264b",
            fontWeight: 600,
            marginBottom: "8px",
          }}
        >
          Search for a student
        </label>

        <input
          id="student-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Enter a name, email or training programme..."
          style={{
            width: "100%",
            maxWidth: "480px",
            padding: "12px 14px",
            border: "1px solid #cbd5e1",
            borderRadius: "8px",
            fontSize: "15px",
            outlineColor: "#b38b35",
          }}
        />

        <div style={{ marginTop: "16px", maxWidth: "480px" }}>
          <label
            htmlFor="status-filter"
            style={{
              display: "block",
              color: "#10264b",
              fontWeight: 600,
              marginBottom: "8px",
            }}
          >
            Filter by enrollment status
          </label>

          <select
            id="status-filter"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            style={{
              width: "100%",
              padding: "12px 14px",
              border: "1px solid #cbd5e1",
              borderRadius: "8px",
              fontSize: "15px",
              background: "#fff",
            }}
          >
            <option value="all">All students</option>
            <option value="pending">Pending</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>

        <p style={{ color: "#64748b", fontSize: "13px", marginTop: "8px" }}>
          Showing {filteredStudents.length} of {students.length} students
        </p>
      </div>

      {filteredStudents.length > 0 ? (
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left",
              minWidth: "850px",
            }}
          >
            <thead>
              <tr style={{ background: "#f1f5f9" }}>
                <th style={{ padding: "14px" }}>Full name</th>
                <th style={{ padding: "14px" }}>Email</th>
                <th style={{ padding: "14px" }}>English level</th>
                <th style={{ padding: "14px" }}>Training programme</th>
                <th style={{ padding: "14px" }}>Enrollment status</th>
                <th style={{ padding: "14px" }}>Registration date</th>
                <th style={{ padding: "14px" }}>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr
                  key={student.id}
                  style={{ borderTop: "1px solid #e2e8f0" }}
                >
                  <td style={{ padding: "14px" }}>
                    {student.full_name || "Not provided"}
                  </td>

                  <td style={{ padding: "14px" }}>
                    {student.email || "Not provided"}
                  </td>

                  <td style={{ padding: "14px" }}>
                    {student.english_level || "Not assigned"}
                  </td>

                  <td style={{ padding: "14px" }}>
                    {student.training_program || "Not assigned"}
                  </td>

                  <td style={{ padding: "14px" }}>
                    {student.enrollment_status === "active"
                      ? "Active"
                      : student.enrollment_status === "suspended"
                        ? "Suspended"
                        : "Pending"}
                  </td>

                  <td style={{ padding: "14px" }}>
                    {new Date(student.created_at).toLocaleDateString("en-GB")}
                  </td>

                  <td style={{ padding: "14px" }}>
                    <Link
                      href={`/admin/students/${student.id}`}
                      style={{
                        color: "#b38b35",
                        fontWeight: 700,
                        textDecoration: "none",
                        whiteSpace: "nowrap",
                      }}
                    >
                      View profile →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p style={{ color: "#64748b" }}>
          {search.trim()
            ? "No students match your search."
            : "No students have registered yet."}
        </p>
      )}
    </>
  );
}
