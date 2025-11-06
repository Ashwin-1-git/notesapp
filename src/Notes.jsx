import React, { useState, useEffect } from "react";

function Notes() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes_v2");
    return saved ? JSON.parse(saved) : [];
  });

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");

  // Save notes to localStorage
  useEffect(() => {
    localStorage.setItem("notes_v2", JSON.stringify(notes));
  }, [notes]);

  // Add new note
  const addNote = (e) => {
    e.preventDefault();
    if (!title.trim() && !content.trim()) {
      alert("Please enter a title or content!");
      return;
    }

    const newNote = {
      id: Date.now(),
      title: title || "Untitled",
      content,
      date: new Date().toLocaleString(),
    };

    setNotes([newNote, ...notes]);
    setTitle("");
    setContent("");
  };

  // Delete note
  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  // Filter notes
  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="card shadow p-4 border-0 rounded-4">
      {/* Add Note Form */}
      <form onSubmit={addNote} className="mb-4">
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="form-control mb-3"
          rows="3"
          placeholder="Write your note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className="text-center">
          <button className="btn btn-sm btn-primary px-4 fw-semibold">
            Add Note
          </button>
        </div>
      </form>

      

      {/* Notes List */}
      {filteredNotes.length === 0 ? (
        <p className="text-center text-muted">No notes found.</p>
      ) : (
        <div className="row g-3">
          {filteredNotes.map((note) => (
            <div className="col-md-4" key={note.id}>
              <div className="card h-100 shadow-sm border-0 rounded-4">
                <div className="card-body">
                  <h5 className="card-title fw-bold">{note.title}</h5>
                  <p className="card-text text-muted">{note.content}</p>
                </div>
                <div className="card-footer bg-white d-flex justify-content-between align-items-center">
                  <small className="text-secondary">{note.date}</small>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => deleteNote(note.id)}
                  >
                    <i className="bi bi-trash"></i> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Notes;
