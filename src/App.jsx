import { useEffect, useState } from 'react';
import './App.css';

import Header from './components/Header';
import SearchBar from './components/SearchBar';
import NoteCard from './components/NoteCard';
import EmptyState from './components/EmptyState';
import NoteForm from './components/NoteForm';
import NoteViewer from './components/NoteViewer';
import noteStorage from './utils/storage';

function App() {
  const [notes, setNotes] = useState(() => noteStorage.getNotes());
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [viewingNote, setViewingNote] = useState(null);

  useEffect(() => {
    noteStorage.saveNotes(notes);
  }, [notes]);

  const filteredNotes = notes.filter((note) => {
    const title = note.title.toLowerCase().trim();
    const content = note.content.toLowerCase().trim();
    const search = searchTerm.toLowerCase().trim();

    return title.includes(search) || content.includes(search);
  });

  const handleCreate = () => {
    setEditingNote(null);
    setIsFormOpen(true);
  };

  const handleSave = (noteData) => {
    if (editingNote) {
      setNotes((currentNotes) =>
        currentNotes.map((note) =>
          note.id === editingNote.id
            ? {
                ...note,
                title: noteData.title,
                content: noteData.content,
                updatedAt: new Date().toISOString(),
              }
            : note
        )
      );
    } else {
      const newNote = {
        id: Date.now(),
        title: noteData.title,
        content: noteData.content,
        updatedAt: new Date().toISOString(),
      };

      setNotes((currentNotes) => [newNote, ...currentNotes]);
    }

    setIsFormOpen(false);
    setEditingNote(null);
  };

  const handleDelete = (id) => {
    setNotes((currentNotes) =>
      currentNotes.filter((note) => note.id !== id)
    );

    // Close viewer if the currently opened note is deleted
    if (viewingNote?.id === id) {
      setViewingNote(null);
    }
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setIsFormOpen(true);
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setEditingNote(null);
  };

  return (
    <div className="app">
      <Header onCreate={handleCreate} />

      <main className="main-content">
        <SearchBar
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
        />

        <section className="notes-section">
          <div className="section-header">
            <div>
              <h2>Your Notes</h2>

              <p>
                {notes.length === 0
                  ? 'Start capturing your thoughts.'
                  : `${notes.length} ${
                      notes.length === 1 ? 'note' : 'notes'
                    }`}
              </p>
            </div>
          </div>

          {filteredNotes.length > 0 ? (
            <div className="notes-grid">
              {filteredNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onOpen={setViewingNote}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              searchTerm={searchTerm}
              onCreate={handleCreate}
            />
          )}
        </section>
      </main>

      {isFormOpen && (
        <NoteForm
          note={editingNote}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      {viewingNote && (
        <NoteViewer
          note={viewingNote}
          onClose={() => setViewingNote(null)}
        />
      )}
    </div>
  );
}

export default App;