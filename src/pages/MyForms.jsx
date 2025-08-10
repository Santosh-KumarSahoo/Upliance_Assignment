import React, { useState, useEffect } from 'react';
import { Trash2, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function MyForms() {
  const [forms, setForms] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedForms = JSON.parse(localStorage.getItem('forms') || '[]');
    setForms(savedForms);
  }, []);

  const deleteForm = (id) => {
    const updated = forms.filter((f) => f.id !== id);
    setForms(updated);
    localStorage.setItem('forms', JSON.stringify(updated));
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-blue-500 mb-6">My Forms</h1>
      {forms.length === 0 ? (
        <p className="text-gray-500 text-center">No saved forms.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {forms.map((form) => (
            <div
              key={form.id}
              className="border rounded-lg p-4 shadow-sm flex flex-col justify-between"
            >
              <div>
                <h2 className="font-semibold text-lg sm:text-xl mb-2 text-gray-300">
                  {form.name}
                </h2>
                <p className="text-gray-400 text-sm sm:text-base">
                  {form.fields.length} fields
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 mt-4">
                <button
                  onClick={() => navigate(`/preview/${form.id}`)} // ✅ FIXED
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                >
                  <Eye className="w-4 h-4" /> Preview
                </button>
                <button
                  onClick={() => deleteForm(form.id)}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
