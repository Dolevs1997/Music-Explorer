/* eslint-disable react/prop-types */
function Button({ className, children, onClick, type, loading, ...rest }) {
  return (
    <button
      {...rest}
      className={className}
      onClick={onClick}
      type={type}
      disabled={loading}
    >
      {children}
    </button>
  );
}

export default Button;
