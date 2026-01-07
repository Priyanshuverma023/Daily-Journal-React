import { useState } from 'react';
import './App.css';
import JournalForm from './components/JournalForm';
import JournalList from './components/JournalList';
import { JournalProvider } from './context/JournalContext';

function App() {
  const [editingId, setEditingId] = useState(null);
  const [searchDate, setSearchDate] = useState('');

  return (
    <JournalProvider>
      <div className='min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-6'>
        <div className='text-center mb-10'>
          <h1 className='text-4xl font-bold text-gray-800 mb-2'>
            📔 Daily Journal
          </h1>
          <p className='text-gray-600'>
            Write, reflect, and remember your moments
          </p>
        </div>

        <JournalForm />

        <div className='bg-white rounded-lg p-4 mb-6 shadow'>
          <label className='block text-gray-700 font-bold mb-2'>
            Filter by Date:
          </label>
          <input
            type='date'
            value={searchDate}
            onChange={(e) => setSearchDate(e.target.value)}
            className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500'
          />
          {searchDate && (
            <button
              onClick={() => setSearchDate('')}
              className='mt-2 text-blue-600 hover:text-blue-800 text-sm'
            >
              Clear Filter
            </button>
          )}
        </div>
        <JournalList
          searchDate={searchDate}
          editingId={editingId}
          setEditingId={setEditingId}
        />
      </div>
    </JournalProvider>
  );
}

export default App;
