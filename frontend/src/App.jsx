import { useEffect, useState } from "react";

function App() {
  const [posts, setPosts] = useState([]);
  const [ws, setWs] = useState(null);

  useEffect(() => {
    // Fetch initial posts
    fetch("https://your-app.onrender.com/posts")
      .then(res => res.json())
      .then(data => setPosts(data));

    // WebSocket connection
    const socket = new WebSocket("ws://localhost:8080");

    socket.onmessage = (event) => {
      setPosts(JSON.parse(event.data));
    };

    setWs(socket);

    return () => socket.close();
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value;

    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(value);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Posts</h1>

      <input
        type="text"
        placeholder="Search posts..."
        onChange={handleSearch}
        style={{ padding: "10px", width: "300px", marginBottom: "20px" }}
      />

      {posts.map(post => (
        <div key={post._id} style={{ marginBottom: "20px", borderBottom: "1px solid #ccc" }}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}

export default App;