import React, { useEffect, useState } from "react";

const API = ""; // use Vite proxy

export default function Admin() {
  const [studentId, setStudentId] = useState("");
  const [name, setName] = useState("");
  const [imageDataUrl, setImageDataUrl] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [students, setStudents] = useState([]);

  const parseJSON = async (res) => {
    const ct = res.headers?.get?.('content-type') || '';
    if (ct.includes('application/json')) return res.json();
    const text = await res.text();
    throw new Error(`Server returned non-JSON (${res.status}). ${text.slice(0, 200)}`);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) { // 10MB guard to fit server 15MB limit
      setMessage("File too large. Please choose an image under 10MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImageDataUrl(reader.result);
      setMessage("Image ready to upload.");
    };
    reader.readAsDataURL(file);
  };

  const registerPhoto = async () => {
    if (!studentId.trim()) {
      setMessage("Student ID is required.");
      return;
    }
    if (!imageDataUrl) {
      setMessage("Choose an image first.");
      return;
    }
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch(`${API}/api/students/registerPhoto`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: studentId.trim(), name: name || null, photo: imageDataUrl }),
      });
      const data = await parseJSON(res);
      if (!res.ok) throw new Error(data.error || "Failed to register photo");
      setMessage(`Registered photo for ${studentId}.`);
      setStudentId("");
      setName("");
      setImageDataUrl(null);
      await loadStudents();
    } catch (err) {
      setMessage(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const loadStudents = async () => {
    try {
      const res = await fetch(`${API}/api/students`);
      const list = await parseJSON(res);
      setStudents(Array.isArray(list) ? list : []);
    } catch (err) {
      setMessage(err.message || "Failed to load students");
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  return (
    <div style={{ maxWidth: 760, margin: "2rem auto", padding: 20, background: "#fff", borderRadius: 10 }}>
      <h2>Admin: Register Student Photo</h2>
      <p style={{ color: "#666" }}>Upload clear, frontal images with good lighting. These are used for camera-based attendance matching.</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        <input
          type="text"
          placeholder="Student ID (required)"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
        />
        <input
          type="text"
          placeholder="Name (optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
        <input type="file" accept="image/*" onChange={handleFileUpload} />
        <button onClick={registerPhoto} disabled={loading}> {loading ? "Registering..." : "Register Photo"} </button>
      </div>

      {imageDataUrl && (
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 12, color: "#555", marginBottom: 6 }}>Preview</div>
          <img src={imageDataUrl} alt="preview" style={{ maxWidth: 240, borderRadius: 8, border: "1px solid #ddd" }} />
        </div>
      )}

      {message && (
        <div style={{ marginTop: 8, fontWeight: 600, color: message.toLowerCase().includes("fail") ? "#b00020" : "#0a8a0a" }}>{message}</div>
      )}

      <h3 style={{ marginTop: 24 }}>Registered Students</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
        {students.map((s) => (
          <div key={s.studentId} style={{ border: "1px solid #eee", borderRadius: 8, padding: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <img src={s.photoPath} alt={s.studentId} width={56} height={56} style={{ objectFit: "cover", borderRadius: 6, border: "1px solid #ddd" }} />
              <div>
                <div style={{ fontWeight: 600 }}>{s.studentId}</div>
                <div style={{ color: "#666" }}>{s.name || "(no name)"}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
