const variantMap = {
  success: 'badge-success',
  warning: 'badge-warning',
  danger: 'badge-danger',
  info: 'badge-info',
  neutral: 'badge-neutral',
  active: 'badge-success',
  paid: 'badge-success',
  pending: 'badge-warning',
  overdue: 'badge-danger',
  completed: 'badge-info',
  cancelled: 'badge-neutral',
  'in-progress': 'badge-info',
};

const dotColors = {
  'badge-success': 'bg-green-400',
  'badge-warning': 'bg-yellow-400',
  'badge-danger': 'bg-red-400',
  'badge-info': 'bg-indigo-400',
  'badge-neutral': 'bg-slate-400',
};

function Badge({ variant = 'neutral', children, dot = true }) {
  const cls = variantMap[variant] ?? 'badge-neutral';
  return (
    <span className={`badge ${cls}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[cls]}`} />}
      {children}
    </span>
  );
}

export default Badge;
