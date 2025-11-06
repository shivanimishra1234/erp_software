import React, { useRef, useState, useEffect } from "react";
const API = ""; // use Vite proxy to backend

export default function Attendance() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [captured, setCaptured] = useState(null);
  const [studentId, setStudentId] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null); // "present" | "absent" | null

  // Start camera
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) videoRef.current.srcObject = stream;
      setMessage("");
    } catch (err) {
      setMessage("Camera access denied or not available.");
    }
  };

  // Capture photo
  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);
    setCaptured(canvas.toDataURL("image/png"));
  };

  // Submit attendance (requires studentId, subject, captured photo)
  const handleSubmit = async () => {
    setStatus(null);
    if (!studentId.trim()) {
      setMessage("Enter your Student ID.");
      return;
    }
    if (!subject) {
      setMessage("Select a subject.");
      return;
    }
    if (!captured) {
      setMessage("Capture your photo first.");
      return;
    }
    try {
      const res = await fetch(`${API}/api/attendance`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: studentId.trim(), subject, photo: captured }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("absent");
        setMessage(data.error || data.reason || "Unable to mark attendance.");
        return;
      }
      const present = data?.record?.status === "present" || data?.matched === true;
      setStatus(present ? "present" : "absent");
      setMessage(present ? `Present marked for ${studentId}` : `Absent recorded for ${studentId}`);
      setCaptured(null);
      setSubject("");
    } catch (err) {
      setStatus("absent");
      setMessage(err.message || "Failed to mark attendance.");
    } finally {
      // Stop camera after attempt
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
      }
    }
  };

  // Stop camera on unmount
  useEffect(() => {
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  return (
    <div style={{ maxWidth: 520, margin: "2rem auto", padding: 20, background: "#fff", borderRadius: 10 }}>
      <h2>Mark Attendance</h2>

      <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
        <input
          type="text"
          placeholder="Student ID"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          style={{ flex: 1 }}
        />
        <select value={subject} onChange={(e) => setSubject(e.target.value)} style={{ width: 200 }}>
          <option value="">Select Subject</option>
          <option value="Maths">Maths</option>
          <option value="Physics">Physics</option>
          <option value="Chemistry">Chemistry</option>
        </select>
      </div>

      <div>
        <video ref={videoRef} autoPlay style={{ width: "100%", borderRadius: 8, marginBottom: 10, background: "#000" }} />
        <canvas ref={canvasRef} style={{ display: "none" }} />
        {captured && (
          <img src={captured} alt="Captured" style={{ width: "100%", borderRadius: 8, marginBottom: 10 }} />
        )}
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={startCamera}>Start Camera</button>
        <button onClick={capturePhoto}>Capture</button>
        <button onClick={handleSubmit}>Mark Attendance</button>
      </div>

      {message && (
        <div style={{ marginTop: 12, color: status === "present" ? "#0a8a0a" : "#b00020", fontWeight: 600 }}>
          {message}
        </div>
      )}
    </div>
  );
}
