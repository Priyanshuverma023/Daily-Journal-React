import { useState, useContext } from 'react';
import { JournalContext } from '../context/JournalContext';

function JournalEntry({ entry, onEdit, isEditing }) {
  const { updateEntry, deleteEntry } = useContext(JournalContext);
  const [editTitle, setEditTitle] = useState(entry.title);
  const [editContent, setEditContent] = useState('');

  const handleSave = () => {
    if (!editTitle.trim() || !editContent.trim()) {
      alert('Title and content connot be empty');
      return;
    }
    updateEntry(entry.id, editTitle, editContent);
    onEdit(null);
  };

  const handleDelete = () => {
    if (window.confirm('Delete this entry?')) {
      deleteEntry(entry.id);
    }
  };

  return (
    <div className='bg-white border-gray-200 rounded-lg p-6 shadow hover:shadow-lg transition mb-4'>
      {isEditing ? (
        <div>
          <input
            type='text'
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            rows='6'
            className='w-full px-2 py-1 border border-purple-500 rounded mb-4'
          />
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            rows='6'
            className='w-full px-2 py-1 border-purple-500 rounded mb-4'
          />

          <div className='flex gap-2'>
            <button
              onClick={handleSave}
              className='bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700'
            >
              Save
            </button>
            <button
              onClick={() => onEdit(null)}
              className='bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700'
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className='flex justify-between items-start mb-2'>
            <div>
              <h3 className='text-2xl font-bold text-gray-800'>
                {entry.title}
              </h3>
              <p className='text-gray-500 text-sm'>📅 {entry.date}</p>
            </div>
            <div className='space-x-2'>
              <button
                onClick={() => onEdit(entry.id)}
                className='text-yellow-600 hover:text-yellow-800 text-lg'
              >
                ✏️
              </button>
              <button
                onClick={handleDelete}
                className='text-red-600 hover:text-red-800 text-lg'
              >
                🗑️
              </button>
            </div>
          </div>
          <p className='text-gray-700 leading-relaxed whitespace-pre-wrap'>
            {entry.content}
          </p>
        </div>
      )}
    </div>
  );
}

export default JournalEntry;
