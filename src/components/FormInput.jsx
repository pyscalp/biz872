import React from 'react';

/**
 * @param {object} props
 * @param {string} props.name
 * @param {string} props.label
 * @param {object} props.register
 * @param {object} [props.errors]
 * @param {string} [props.type='text']
 * @param {string} [props.placeholder]
 * @param {boolean} [props.isTextarea=false]
 */
const FormInput = ({ name, label, register, errors, type = 'text', placeholder, isTextarea = false }) => {
  const commonProps = {
    id: name,
    name: name,
    placeholder: placeholder,
    ...register(name),
    className: `block w-full px-4 py-3 rounded-md bg-brand-gray border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-brand-gold sm:text-sm ${errors && errors[name] ? 'border-red-500' : 'border-gray-600'}`
  };

  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-brand-light-gray mb-2">
        {label}
      </label>
      {isTextarea ? (
        <textarea {...commonProps} rows={4}></textarea>
      ) : (
        <input {...commonProps} type={type} />
      )}
      {errors && errors[name] && <p className="mt-2 text-sm text-red-500">{errors[name].message}</p>}
    </div>
  );
};

export default FormInput;