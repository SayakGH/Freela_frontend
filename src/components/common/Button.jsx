import LoadingSpinner from './LoadingSpinner';

const variants = {
  primary: 'btn-primary w-full flex items-center justify-center gap-2 text-sm',
  secondary:
    'w-full flex items-center justify-center gap-2 px-4 py-3 rounded-[0.625rem] border border-[rgba(99,102,241,0.25)] text-[#a5b4fc] bg-[rgba(99,102,241,0.08)] hover:bg-[rgba(99,102,241,0.15)] hover:border-[rgba(99,102,241,0.4)] transition-all duration-200 font-semibold text-sm cursor-pointer',
  ghost:
    'w-full flex items-center justify-center gap-2 px-4 py-3 rounded-[0.625rem] text-[#94a3b8] hover:text-[#c7d2fe] hover:bg-[rgba(99,102,241,0.08)] transition-all duration-200 font-medium text-sm cursor-pointer',
  danger:
    'w-full flex items-center justify-center gap-2 px-4 py-3 rounded-[0.625rem] border border-[rgba(239,68,68,0.3)] text-[#f87171] bg-[rgba(239,68,68,0.08)] hover:bg-[rgba(239,68,68,0.15)] transition-all duration-200 font-semibold text-sm cursor-pointer',
};

function Button({
  children,
  variant = 'primary',
  loading = false,
  disabled = false,
  type = 'button',
  onClick,
  className = '',
  fullWidth = true,
  ...rest
}) {
  const base = fullWidth ? variants[variant] : variants[variant].replace('w-full ', '');
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${base} ${className}`}
      {...rest}
    >
      {loading && <LoadingSpinner size="sm" />}
      {children}
    </button>
  );
}

export default Button;
