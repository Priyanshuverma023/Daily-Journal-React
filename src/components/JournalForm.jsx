import { useState, useContext } from 'react';
import { JournalContext } from '../context/JournalContext';

function JournalForm() {
  const { addEntry } = useContext(JournalContext);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === '' || !content.trim()) return;

    if (title.length > 100) {
      setError('Title is too long (max 100 characters)');
      return;
    }
    addEntry(title, content);
    setTitle('');
    setContent('');
    setError('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className='bg-white p-6 rounded-lg shadow-md mb-6'
    >
      <h2 className='text-2xl font-bold mb-4 text-gray-800'>New Entry</h2>
      {error && (
        <div className='bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4'>
          🜂{error}
        </div>
      )}

      <div className='space-y-4'>
        <div>
          {' '}
          {/* Title */}
          <label htmlFor='title' className='block text-gray-700 font-bold mb-2'>
            Entry Title *
          </label>
          <input
            type='text'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Today's Reflections, Happy Moment"
            className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500'
          />
          <small className='text-gray-500'>Max 100 characters</small>
        </div>

        {/* Form content */}
        <div>
          <label
            className='block text-gray-700 font-bold mb-2'
            htmlFor='Content'
          >
            Entry Content *
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder='Write your thoughts, feelings, and experiences...'
            rows='8'
            className='w-full px-4 py-2 border  border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500'
          />
        </div>
      </div>

      <button
        type='submit'
        className='mt-6 w-full bg-purple-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-700 transition'
      >
        Save Entry ⎙
      </button>
    </form>
  );
}

export default JournalForm;
