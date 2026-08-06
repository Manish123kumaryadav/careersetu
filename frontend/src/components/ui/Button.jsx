export default function Button({ variant = 'primary', loading, children, className = '', ...props }) {
  const base = variant === 'primary' ? 'btn-primary' : 'btn-outline';
  return (
    <button className={`${base} ${className}`} disabled={loading || props.disabled} {...props}>
      {loading ? 'Please wait...' : children}
    </button>
  );
}
