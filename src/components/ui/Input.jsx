/**
 * Reusable Input with label, error, and helper text
 */
export function Input({
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
  required = false,
  min,
  max,
  step,
  className = "",
  ...props
}) {
  return (
    <div className={`input-group ${className}`.trim()}>
      {label && (
        <label htmlFor={name} className="input-label">
          {label}
          {required && <span className="input-required">*</span>}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        min={min}
        max={max}
        step={step}
        className={`input-field ${error ? "input-field--error" : ""}`}
        {...props}
      />
      {error && <span className="input-error">{error}</span>}
    </div>
  );
}

/**
 * Reusable Select dropdown
 */
export function Select({
  label,
  name,
  value,
  onChange,
  error,
  required = false,
  children,
  placeholder = "Select an option",
  className = "",
}) {
  return (
    <div className={`input-group ${className}`.trim()}>
      {label && (
        <label htmlFor={name} className="input-label">
          {label}
          {required && <span className="input-required">*</span>}
        </label>
      )}
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className={`input-field ${error ? "input-field--error" : ""}`}
      >
        <option value="" disabled>{placeholder}</option>
        {children}
      </select>
      {error && <span className="input-error">{error}</span>}
    </div>
  );
}

