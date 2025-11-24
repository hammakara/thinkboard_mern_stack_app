import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import api from "./lib/axios";
import NoteCard from "./components/NoteCard";

const HomePage = () => {
  const [notes, setNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNotes = async () => {
      setIsLoading(true);
      try {
        const res = await api.get("/api/notes");
        setNotes(res.data);
      } catch (error) {
        console.error("Failed to fetch notes:", error);
        setError("Failed to load notes. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchNotes();
  }, []);

  return (
    <div className="min-h-screen bg-base-300">
      <Navbar />
      <div className="max-w-7xl mx-auto p-4 mt-6">
        {isLoading && (
          <div className="text-center text-primary py-10">
            <div className="spinner">Loading...</div>
          </div>
        )}
        {error && <div className="text-center text-red-500 py-10">{error}</div>}
        {notes.length === 0 && !isLoading && !error && (
          <div className="text-center text-gray-600 py-10">
            No notes available.
          </div>
        )}
        {notes.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {notes.map((note) => (
              <NoteCard key={note.id} note={note} setNotes={setNotes} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
