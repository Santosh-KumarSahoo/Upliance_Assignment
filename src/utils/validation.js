export const validateField = (field, value) => {
  if (field.required && (value === '' || value == null || (Array.isArray(value) && value.length === 0))) {
    return `${field.label || 'Field'} is required`;
  }
  return null;
};

export const validateForm = (fields, values) => {
  const errors = {};
  fields.forEach((field) => {
    const error = validateField(field, values[field.id]);
    if (error) errors[field.id] = error;
  });
  return errors;
};
