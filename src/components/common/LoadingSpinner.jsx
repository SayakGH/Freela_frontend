const sizes = {
  sm: 'w-4 h-4 border-2',
  md: 'w-6 h-6 border-2',
  lg: 'w-10 h-10 border-[3px]',
};

function LoadingSpinner({ size = 'md', className = '' }) {
  return (
    <div
      className={`${sizes[size]} rounded-full border-[rgba(99,102,241,0.2)] border-t-brand-400 animate-spin ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
}

export default LoadingSpinner;
