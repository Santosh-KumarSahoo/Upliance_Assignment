import React from 'react';

export default function FormFieldRenderer({ field, value, onChange }) {
  const commonProps = {
    id: field.id,
    name: field.id,
    required: field.required,
    value: value || '',
    onChange: (e) => onChange(field.id, e.target.value),
    className: "w-full border p-2 rounded bg-gray-300"
  };

  switch (field.type) {
    case 'text':
    case 'number':
      return (
        <div className="flex flex-col gap-2">
          <label htmlFor={field.id} className="font-medium text-md text-gray-300">{field.label} {commonProps.required && <span className="text-red-500">*</span>}</label>
          <input className='bg-gray-500' type={field.type} {...commonProps} />
        </div>
      );

    case 'textarea':
      return (
        <div className="flex flex-col gap-2">
          <label htmlFor={field.id} className="font-medium text-md text-gray-300">{field.label}</label>
          <textarea {...commonProps} />
        </div>
      );

    case 'select':
      return (
        <div className="flex flex-col gap-2">
          <label htmlFor={field.id} className="font-medium text-md text-gray-300">{field.label}</label>
          <select {...commonProps}>
            <option value="">Select...</option>
            {field.options?.map((opt, idx) => (
              <option key={idx} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      );

    case 'radio':
      return (
        <div className="flex flex-col gap-2">
          <span className="font-medium text-md text-gray-300">{field.label}</span>
          {field.options?.map((opt, idx) => (
            <label key={idx} className="flex items-center gap-2 text-md text-black">
              <input
                type="radio"
                name={field.id}
                value={opt}
                checked={value === opt}
                onChange={() => onChange(field.id, opt)}
              />
              {opt}
            </label>
          ))}
        </div>
      );

    case 'checkbox':
      return (
        <div className="flex flex-col gap-2">
          <span className="font-medium text-md text-gray-300">{field.label}</span>
          {field.options?.map((opt, idx) => (
            <label key={idx} className="flex items-center gap-2 text-md text-black">
              <input
                type="checkbox"
                value={opt}
                checked={value?.includes(opt)}
                onChange={(e) => {
                  const checked = e.target.checked;
                  onChange(
                    field.id,
                    checked
                      ? [...(value || []), opt]
                      : (value || []).filter((v) => v !== opt)
                  );
                }}
              />
              {opt}
            </label>
          ))}
        </div>
      );

        case 'date':
    return (
      <div className="flex flex-col gap-2">
        <label htmlFor={field.id} className="font-medium text-md text-gray-300">
          {field.label} {commonProps.required && <span className="text-red-500">*</span>}
        </label>
        <input className='bg-gray-500' type="date" {...commonProps} />
      </div>
    );

    default:
      return null;
  }
}
