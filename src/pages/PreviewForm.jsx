import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import FormFieldRenderer from '../components/FormFieldRenderer';

export default function PreviewForm() {
  const { id } = useParams(); // ✅ Get id from URL
  const [form, setForm] = useState(null);
  const [values, setValues] = useState({});

  useEffect(() => {
    const savedForms = JSON.parse(localStorage.getItem('forms') || '[]');
    const foundForm = savedForms.find((f) => f.id === id);
    setForm(foundForm || null);
  }, [id]);

  const handleChange = (fieldId, value) => {
    setValues({ ...values, [fieldId]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted Successfully");
  };

  if (!form) {
    return <p className="text-center text-gray-500 mt-6">No form available to preview.</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-blue-500 mb-6">Preview Form</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {form.fields.map((field) => (
          <FormFieldRenderer
            key={field.id}
            field={field}
            value={values[field.id] || ""}
            onChange={handleChange}
          />
        ))}
        <button
          type="submit"
          className="w-full sm:w-auto bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
