import React from "react";
import Notes from "./Notes";

function App() {
  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <h1 className="text-center fw-bold mb-4">📝 My Notes</h1>
        <Notes />
      </div>
    </div>
  );
}

export default App;
