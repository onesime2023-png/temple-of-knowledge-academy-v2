"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type StudentFormProps = {
  student: {
    id: string;
    full_name: string | null;
    phone: string | null;
    birth_date: string | null;
    address: string | null;
    city: string | null;
    english_level: string | null;
    training_program: string | null;
    enrollment_status: string;
  };
};

const fieldStyle = {
  width: "100%",
  padding: "12px",
  border: "1px solid #cbd5e1",
  borderRadius: "8px",
  fontSize: "15px",
};

const labelStyle = {
  display: "block",
  color: "#10264b",
  fontWeight: 600,
  marginBottom: "7px",
};

export default function StudentEditForm({ student }: StudentFormProps) {
  const [fullName, setFullName] = useState(student.full_name ?? "");
  const [phone, setPhone] = useState(student.phone ?? "");
  const [birthDate, setBirthDate] = useState(student.birth_date ?? "");
  const [address, setAddress] = useState(student.address ?? "");
  const [city, setCity] = useState(student.city ?? "");
  const [englishLevel, setEnglishLevel] = useState(student.english_level ?? "");
  const [trainingProgram, setTrainingProgram] = useState(student.training_program ?? "");
  const [enrollmentStatus, setEnrollmentStatus] = useState(student.enrollment_status);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    setIsError(false);

    const supabase = createClient();

    const { error } = await supabase.rpc("admin_update_student", {
      p_student_id: student.id,
      p_full_name: fullName.trim() || null,
      p_phone: phone.trim() || null,
      p_birth_date: birthDate || null,
      p_address: address.trim() || null,
      p_city: city.trim() || null,
      p_english_level: englishLevel || null,
      p_training_program: trainingProgram.trim() || null,
      p_enrollment_status: enrollmentStatus,
    });

    setSaving(false);

    if (error) {
      setIsError(true);
      setMessage(`Save failed (${error.code}): ${error.message}`);
      return;
    }

    setMessage("Student profile updated successfully.");
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "grid", gap: "20px" }}>
      <div>
        <label htmlFor="full-name" style={labelStyle}>Full name</label>
        <input id="full-name" value={fullName} onChange={(event) => setFullName(event.target.value)} style={fieldStyle} />
      </div>

      <div>
        <label htmlFor="phone" style={labelStyle}>Phone number</label>
        <input id="phone" type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} style={fieldStyle} />
      </div>

      <div>
        <label htmlFor="birth-date" style={labelStyle}>Date of birth</label>
        <input id="birth-date" type="date" value={birthDate} onChange={(event) => setBirthDate(event.target.value)} style={fieldStyle} />
      </div>

      <div>
        <label htmlFor="address" style={labelStyle}>Address</label>
        <input id="address" value={address} onChange={(event) => setAddress(event.target.value)} style={fieldStyle} />
      </div>

      <div>
        <label htmlFor="city" style={labelStyle}>City</label>
        <input id="city" value={city} onChange={(event) => setCity(event.target.value)} style={fieldStyle} />
      </div>

      <div>
        <label htmlFor="english-level" style={labelStyle}>English level</label>
        <select id="english-level" value={englishLevel} onChange={(event) => setEnglishLevel(event.target.value)} style={fieldStyle}>
          <option value="">Not assigned</option>
          {["A0", "A1", "A2", "B1", "B2", "C1", "C2"].map((level) => (
            <option key={level} value={level}>{level}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="training-program" style={labelStyle}>Training programme</label>
        <input id="training-program" value={trainingProgram} onChange={(event) => setTrainingProgram(event.target.value)} placeholder="e.g. General English, Business English" style={fieldStyle} />
      </div>

      <div>
        <label htmlFor="enrollment-status" style={labelStyle}>Enrollment status</label>
        <select id="enrollment-status" value={enrollmentStatus} onChange={(event) => setEnrollmentStatus(event.target.value)} style={fieldStyle}>
          <option value="pending">Pending</option>
          <option value="active">Active</option>
          <option value="suspended">Suspended</option>
        </select>
      </div>

      {message && (
        <p role="status" style={{ color: isError ? "#b91c1c" : "#15803d", fontWeight: 600 }}>
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        style={{
          background: "#10264b",
          color: "#fff",
          padding: "14px 20px",
          border: "none",
          borderRadius: "8px",
          fontWeight: 700,
          cursor: saving ? "wait" : "pointer",
        }}
      >
        {saving ? "Saving..." : "Save student information"}
      </button>
    </form>
  );
}
