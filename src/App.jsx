import React, { useEffect, useState } from "react";
import axios from "axios";
import MessageCard from "./components/MessageCard";
import "./App.css";

const API = "http://localhost:5000/api/messages";

function App() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    try {
      const res = await axios.get(API);
      setMessages(res.data);
      setLoading(false);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const addMessage = async () => {
    if (!text) return;

    await axios.post(API, { text });
    setText("");
    fetchMessages();
  };

  const deleteMessage = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchMessages();
  };

  return (
    <div className="container">
      <div className="card">
        <h1>🚀 MERN Internship Task</h1>

        <div className="input-section">
          <input
            type="text"
            placeholder="Enter message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button onClick={addMessage}>Add</button>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : messages.length === 0 ? (
          <p>No messages yet</p>
        ) : (
          messages.map((msg) => (
            <MessageCard
              key={msg._id}
              message={msg}
              onDelete={deleteMessage}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;