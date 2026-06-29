const Button = ({
  children,
  type = "button",
  onClick,
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl px-6 py-3 transition ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;