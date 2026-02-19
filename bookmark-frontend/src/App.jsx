import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [bookmarks, setBookmarks] = useState([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:8080/api/bookmarks";

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const fetchBookmarks = async () => {
    const res = await axios.get(API);
    setBookmarks(res.data);
  };

  const addBookmark = async () => {
    if (!title || !url) {
      alert("Please enter title and URL");
      return;
    }

    await axios.post(API, { title, url });
    setTitle("");
    setUrl("");
    fetchBookmarks();
  };

  const deleteBookmark = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchBookmarks();
  };

  const editBookmark = (bookmark) => {
    setEditId(bookmark.id);
    setTitle(bookmark.title);
    setUrl(bookmark.url);
  };

  const updateBookmark = async () => {
    await axios.put(`${API}/${editId}`, { title, url });
    setEditId(null);
    setTitle("");
    setUrl("");
    fetchBookmarks();
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h2>Smart Bookmark Manager</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ marginRight: "10px" }}
      />

      <input
        placeholder="URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ marginRight: "10px" }}
      />

      {editId ? (
        <button onClick={updateBookmark}>Update</button>
      ) : (
        <button onClick={addBookmark}>Add</button>
      )}

      <hr />

      <ul>
        {bookmarks.map((b) => (
          <li key={b.id} style={{ marginBottom: "10px" }}>
            <a href={b.url} target="_blank" rel="noreferrer">
              {b.title}
            </a>

            <button
              onClick={() => editBookmark(b)}
              style={{ marginLeft: "10px" }}
            >
              Edit
            </button>

            <button
              onClick={() => deleteBookmark(b.id)}
              style={{ marginLeft: "5px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
