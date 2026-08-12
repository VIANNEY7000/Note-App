function EmptyState({ searchTerm, onCreate }) {
  if (searchTerm) {
    return (
      <div className="empty-state">
        <div className="empty-icon">⌕</div>

        <h2>No notes found</h2>

        <p>
          We couldn't find any notes matching "{searchTerm}".
        </p>
      </div>
    );
  }

  return (
    <div className="empty-state">
      <div className="empty-icon">✦</div>

      <h2>No notes yet</h2>

      <p>Create your first note and keep your ideas organized.</p>

      <button className="empty-create-btn" onClick={onCreate}>
        + Create your first note
      </button>
    </div>
  );
}

export default EmptyState;