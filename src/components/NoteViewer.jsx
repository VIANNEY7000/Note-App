function NoteViewer({ note, onClose }) {
  if (!note) return null;

  const formattedDate = new Date(note.updatedAt).toLocaleDateString(
    'en-US',
    {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }
  );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="note-viewer"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="viewer-header">
          <div>
            <span className="viewer-label">NOTE</span>
            <h2>{note.title}</h2>
          </div>

          <button
            className="close-btn"
            onClick={onClose}
            aria-label="Close note"
          >
            ×
          </button>
        </div>

        <div className="viewer-content">
          <p>{note.content}</p>
        </div>

        <div className="viewer-footer">
          Last updated {formattedDate}
        </div>
      </div>
    </div>
  );
}

export default NoteViewer;