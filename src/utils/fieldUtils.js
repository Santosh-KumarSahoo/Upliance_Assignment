export const createField = (type = 'text') => ({
  id: crypto.randomUUID(),
  label: '',
  type,
  required: false,
  options: type === 'select' || type === 'radio' || type === 'checkbox' ? [] : []
});

export const fieldTypes = [
  { value: 'text', label: 'Text' },
  { value: 'textarea', label: 'Textarea' },
  { value: 'number', label: 'Number' },
  { value: 'select', label: 'Select' },
  { value: 'radio', label: 'Radio' },
  { value: 'checkbox', label: 'Checkbox' }
];

