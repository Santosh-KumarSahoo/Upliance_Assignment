import React, { useState } from 'react';

export default function OptionsEditor({ options, onChange }) {
  const [newOption, setNewOption] = useState('');

  const addOption = () => {
    if (newOption.trim() === '') return;
    onChange([...options, newOption.trim()]);
    setNewOption('');
  };

  const removeOption = (index) => {
    const updated = options.filter((_, idx) => idx !== index);
    onChange(updated);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={newOption}
          onChange={(e) => setNewOption(e.target.value)}
          placeholder="New option"
          className="w-full border p-2 rounded"
        />
        <button
          type="button"
          onClick={addOption}
          className="w-full sm:w-auto bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Option
        </button>
      </div>

      <ul className="flex flex-col gap-2">
        {options.map((opt, idx) => (
          <li key={idx} className="flex flex-col sm:flex-row justify-between items-center border p-2 rounded">
            <span>{opt}</span>
            <button
              type="button"
              onClick={() => removeOption(idx)}
              className="w-full sm:w-auto text-red-500 hover:text-red-700"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
