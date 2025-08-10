import React, { useState } from 'react';
import FieldConfig from '../components/FieldConfig';
import { v4 as uuidv4 } from 'uuid';
import { useNavigate } from 'react-router-dom';

export default function CreateForm() {
  const [fields, setFields] = useState([]);
  const navigate = useNavigate();

  const addField = () => {
    setFields([
      ...fields,
      { id: uuidv4(), label: '', type: 'text', required: false, options: [] }
    ]);
  };

  const updateField = (updatedField) => {
    setFields(fields.map((f) => (f.id === updatedField.id ? updatedField : f)));
  };

  const deleteField = (id) => {
    setFields(fields.filter((f) => f.id !== id));
  };

  const saveForm = () => {
    const savedForms = JSON.parse(localStorage.getItem('forms') || '[]');
    const newForm = {
      id: uuidv4(),
      name: `Form ${savedForms.length + 1}`,
      fields
    };
    localStorage.setItem('forms', JSON.stringify([...savedForms, newForm]));
    navigate('/myforms');
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-blue-500">
          Create New Form
        </h1>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <button
            onClick={addField}
            className="w-full sm:w-auto bg-gradient-to-r from-purple-500 to-blue-400 text-white px-4 py-2 rounded-lg hover:opacity-90"
          >
            Add Field
          </button>
          <button
            onClick={saveForm}
            className="w-full sm:w-auto bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
          >
            Save Form
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {fields.map((field) => (
          <FieldConfig
            key={field.id}
            field={field}
            onChange={updateField}
            onDelete={deleteField}
          />
        ))}
      </div>

      {fields.length === 0 && (
        <p className="text-gray-500 text-center mt-6">No fields added yet.</p>
      )}
    </div>
  );
}
