import { createContext, useState, useEffect } from 'react';

export const JournalContext = createContext();

export function JournalProvider({ children }) {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    const getItem = localStorage.getItem('journals');
    if (getItem) {
      try {
        setEntries(JSON.parse(getItem));
      } catch (e) {
        console.log('Something went wrong');
      }
    }
  }, []);

  useEffect(() => {
    if (entries.length > 0) {
      localStorage.setItem('journals', JSON.stringify(entries));
    }
  }, [entries]);

  const addEntry = (title, content) => {
    const newEntry = {
      id: Date.now(),
      title,
      content,
      date: new Date().toLocaleDateString(),
      timestamp: new Date().getTime(),
      createdAt: new Date().toISOString(),
    };
    setEntries([newEntry, ...entries]);
  };

  const updateEntry = (id, updatedTitle, updatedContent) => {
    setEntries(
      entries.map(
        (entry) =>
          (entry.id = id
            ? { ...entry, title: updatedTitle, content: updatedContent }
            : entries)
      )
    );
  };

  const deleteEntry = (id) => {
    setEntries(entries.filter((entry) => entry.id !== id));
  };

  const value = {
    entries,
    addEntry,
    updateEntry,
    deleteEntry,
  };
  return (
    <JournalContext.Provider value={value}>{children}</JournalContext.Provider>
  );
}
