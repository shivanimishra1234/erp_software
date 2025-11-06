import React, { useState, useRef, useEffect } from "react";
import "./Chatbot.css"; // 👉 Add styling here

export default function Chatbot() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "👋 Hi! I'm your college assistant. Ask me about timetables, marks, attendance, events, and more.",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef(null);

  const quickQuestions = [
    "What's my attendance percentage?",
    "Show today's timetable",
    "What are my recent marks?",
    "Any upcoming exams?",
    "Library timings?",
  ];

  const generateBotResponse = (userMessage) => {
    const lowerMsg = userMessage.toLowerCase();
    if (lowerMsg.includes("attendance"))
      return "📊 Attendance: Overall 82%, Programming 85%, Mathematics 78%";
    if (lowerMsg.includes("timetable"))
      return "📅 Today's Schedule:\n• 10:00 AM - Data Structures (Lab 301)\n• 12:00 PM - Mathematics (Room 101)";
    if (lowerMsg.includes("marks"))
      return "📝 Recent Marks:\n• Programming Test: 85/100\n• Math Assignment: 78/100\n• Overall Grade: B+";
    if (lowerMsg.includes("exam"))
      return "📢 Upcoming Exams:\n• Mid-terms: May 15, 2024\n• Programming: May 16, 10:00 AM";
    if (lowerMsg.includes("library"))
      return "📚 Library:\n• Timings: 8:00 AM - 8:00 PM\n• Books issued: 2\n• Due date: May 15, 2024";
    return "🤖 I can help with attendance, timetable, marks, exams, library info, and more. Try asking!";
  };

  const handleSend = () => {
    if (!inputText.trim()) return;
    const userMessage = {
      id: Date.now(),
      text: inputText,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputText("");

    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: generateBotResponse(userMessage.text),
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 800);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <h3>🤖 MPGI Assistant</h3>
        <span className="status">🟢 Online</span>
      </div>

      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`message ${msg.sender}`}>
            <div className="message-bubble">
              {msg.text.split("\n").map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
            <div className="message-time">
              {msg.timestamp.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="quick-questions">
        {quickQuestions.map((q, i) => (
          <button key={i} onClick={() => setInputText(q)}>
            {q}
          </button>
        ))}
      </div>

      <div className="chat-input">
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type your message..."
        />
        <button onClick={handleSend} disabled={!inputText.trim()}>
          ➤
        </button>
      </div>
    </div>
  );
}
