import { useContext } from 'react';
import JournalEntry from './JournalEntry';
import { JournalContext } from '../context/JournalContext';

export default function JournalList({ searchDate, setEditingId, editingId }) {
  const { entries  } = useContext(JournalContext);

  const filteredEntries = searchDate
    ? entries.filter((entry) => entry.date === searchDate)
    : entries;

  if (filteredEntries.length === 0) {
    return (
      <div className='text-center py-12'>
        <p className='text-gray-400 text-lg'>📔 No entries found</p>
      </div>
    );
  }

  return (
    <div>
      {filteredEntries.map((entry) => (
        <JournalEntry
          key={entry.id}
          entry={entry}
          onEdit={setEditingId}
          isEditing={editingId === entry.id}
        />
      ))}
    </div>
  );
}
