export const Button = ({
  children,
  onClick,
  className = "",
  variant = "primary",
  size = "default",
  type = "button",
  disabled = false,
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-md hover:shadow-lg",
    outline:
      "border-2 border-blue-600 text-blue-600 bg-white hover:bg-blue-600 hover:text-white focus:ring-blue-500 shadow-sm hover:shadow-md",
    secondary:
      "bg-gray-500 text-white hover:bg-gray-600 focus:ring-gray-400 shadow-md hover:shadow-lg",
    ghost: "text-blue-600 hover:bg-blue-50 focus:ring-blue-500",
    success:
      "bg-green-500 text-white hover:bg-green-600 focus:ring-green-400 shadow-md hover:shadow-lg",
    danger:
      "bg-red-500 text-white hover:bg-red-600 focus:ring-red-400 shadow-md hover:shadow-lg",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    default: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      type={type}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};
