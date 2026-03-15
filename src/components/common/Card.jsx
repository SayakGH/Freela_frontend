function Card({ children, className = '', hover = true, padding = true, ...rest }) {
  return (
    <div
      className={`glass-card ${hover ? '' : 'hover:transform-none hover:shadow-card'} ${
        padding ? 'p-6' : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export default Card;
