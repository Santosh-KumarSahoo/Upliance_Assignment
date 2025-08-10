import React from 'react';
import OptionsEditor from './OptionsEditor';

export default function FieldConfig({ field, onChange, onDelete }) {
  return (
    <div className="border rounded-lg p-4 sm:p-6 flex flex-col gap-4 bg-white shadow-sm">
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder="Field Label"
          value={field.label}
          onChange={(e) => onChange({ ...field, label: e.target.value })}
          className="w-full border p-2 rounded"
        />
        <select
          value={field.type}
          onChange={(e) => onChange({ ...field, type: e.target.value })}
          className="w-full sm:w-auto border p-2 rounded"
        >
          <option value="text">Text</option>
          <option value="textarea">Textarea</option>
          <option value="number">Number</option>
          <option value="select">Select</option>
          <option value="radio">Radio</option>
          <option value="checkbox">Checkbox</option>
          <option value="date">Date</option>
        </select>
      </div>

      {(field.type === 'select' || field.type === 'radio' || field.type === 'checkbox') && (
        <OptionsEditor
          options={field.options || []}
          onChange={(options) => onChange({ ...field, options })}
        />
      )}

      <div className="flex flex-col sm:flex-row gap-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={field.required}
            onChange={(e) => onChange({ ...field, required: e.target.checked })}
          />
          Required
        </label>
      </div>

      <button
        onClick={() => onDelete(field.id)}
        className="w-full sm:w-auto bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
      >
        Delete Field
      </button>
    </div>
  );
}
