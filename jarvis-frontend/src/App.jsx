import { useState, useRef, useEffect } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const executeCommand = (action, target) => {
    if (action === "open_app") {
      alert(`Opening ${target} (simulate system call)`);
      // Later you can connect this to Electron or Python OS commands
    }
  };

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMsg = { sender: "You", text: message };
    setChat(prev => [...prev, userMsg]);
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: message }),
      });

      const data = await response.json();

      if (data.type === "command") {
        executeCommand(data.action, data.target);

        setChat(prev => [
          ...prev,
          { sender: "Jarvis", text: `Executing: ${data.action} ${data.target}` }
        ]);

      } else {
        setChat(prev => [
          ...prev,
          { sender: "Jarvis", text: data.content }
        ]);
      }

    } catch (err) {
      setChat(prev => [
        ...prev,
        { sender: "Jarvis", text: "Connection error." }
      ]);
    }

    setLoading(false);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, loading]);

  return (
    <div className="container">
      <div className="panel">
        <div className="header">
          <div className="core"></div>
          <h1>J.A.R.V.I.S</h1>
        </div>

        <div className="chatBox">
          {chat.map((msg, index) => (
            <div
              key={index}
              className={msg.sender === "You" ? "userBubble" : "aiBubble"}
            >
              {msg.text}
            </div>
          ))}

          {loading && (
            <div className="aiBubble typing">
              Jarvis is thinking...
            </div>
          )}

          <div ref={chatEndRef}></div>
        </div>

        <div className="inputArea">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter your command..."
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage}>⚡</button>
        </div>
      </div>
    </div>
  );
}

export default App;