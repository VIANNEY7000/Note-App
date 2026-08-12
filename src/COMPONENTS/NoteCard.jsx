function NoteCard({ note, onEdit, onDelete }) {
  const formattedDate = new Date(note.updatedAt).toLocaleDateString(
    'en-US',
    {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }
  );

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${note.title}"?`
    );

    if (confirmed) {
      onDelete(note.id);
    }
  };

  return (
    <article className="note-card">
      <div className="note-card-content">
        <div className="note-accent"></div>

        <h3>{note.title}</h3>

        <p>{note.content}</p>
      </div>

      <div className="note-card-footer">
        <span className="note-date">{formattedDate}</span>

        <div className="note-actions">
          <button
            className="edit-btn"
            onClick={() => onEdit(note)}
          >
            Edit
          </button>

          <button
            className="delete-btn"
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default NoteCard;