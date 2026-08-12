const STORAGE_KEY = 'my-notes-app';

class NoteStorage {
  getNotes() {
    try {
      const savedNotes = localStorage.getItem(STORAGE_KEY);

      return savedNotes ? JSON.parse(savedNotes) : [];
    } catch (error) {
      console.error('Failed to load notes:', error);
      return [];
    }
  }

  saveNotes(notes) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch (error) {
      console.error('Failed to save notes:', error);
    }
  }
}

export default new NoteStorage();