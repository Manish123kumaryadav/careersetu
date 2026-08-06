export default function Logo({ className = '' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="14" fill="#1a4bf0" />
        <path
          d="M14 6L18 10.5L14 15L10 10.5L14 6Z"
          fill="white"
        />
        <path
          d="M14 13L18 17.5L14 22L10 17.5L14 13Z"
          fill="white"
          fillOpacity="0.7"
        />
      </svg>
      <span className="text-lg font-bold text-slate-900">CareerSetu</span>
    </div>
  );
}
