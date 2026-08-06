import { forwardRef } from 'react';

const Input = forwardRef(function Input(
  { label, error, type = 'text', className = '', ...props },
  ref
) {
  return (
    <div className={className}>
      {label && <label className="label">{label}</label>}
      <input ref={ref} type={type} className="input" {...props} />
      {error && <p className="field-error">{error}</p>}
    </div>
  );
});

export default Input;