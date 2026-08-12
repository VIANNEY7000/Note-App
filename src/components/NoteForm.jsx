import { useEffect, useState } from 'react';

function NoteForm({ note, onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const isEditing = Boolean(note);

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    } else {
      setTitle('');
      setContent('');
    }

    setError('');
  }, [note]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanTitle = title.trim();
    const cleanContent = content.trim();

    if (!cleanTitle || !cleanContent) {
      setError('Please enter both a title and note content.');
      return;
    }

    onSave({
      title: cleanTitle,
      content: cleanContent,
    });

    setTitle('');
    setContent('');
    setError('');
  };

  return (
    <div className="modal-overlay">
      <div className="note-form-modal">
        <div className="form-header">
          <div>
            <h2>{isEditing ? 'Edit Note' : 'Create Note'}</h2>
            <p>
              {isEditing
                ? 'Make changes to your note.'
                : 'Write down your thoughts and ideas.'}
            </p>
          </div>

          <button
            type="button"
            className="close-btn"
            onClick={onCancel}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="note-title">Title</label>

            <input
              id="note-title"
              type="text"
              placeholder="Give your note a title..."
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setError('');
              }}
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="note-content">Content</label>

            <textarea
              id="note-content"
              placeholder="Start writing your note..."
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                setError('');
              }}
              rows="8"
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="form-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={onCancel}
            >
              Cancel
            </button>

            <button type="submit" className="save-btn">
              {isEditing ? 'Save Changes' : 'Save Note'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NoteForm;