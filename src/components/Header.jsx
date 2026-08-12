import { Pencil } from 'lucide-react';

function Header({ onCreate }) {
  return (
    <header className="header">
      <div className="brand">
        <div className="brand-icon">
          <Pencil size={22} strokeWidth={2.2} />
        </div>

        <div>
          <h1>My Notes</h1>
          <p>Your thoughts, organized.</p>
        </div>
      </div>

      <button className="new-note-btn" onClick={onCreate}>
        <span>+</span>
        New Note
      </button>
    </header>
  );
}

export default Header;