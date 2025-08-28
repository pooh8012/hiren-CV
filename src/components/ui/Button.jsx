// import { clsx } from "clsx";
// import { cva } from "class-variance-authority";

// const buttonVariants = cva(
//   "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
//   {
//     variants: {
//       variant: {
//         primary:
//           "bg-primary-700 text-white hover:bg-primary-800 focus:ring-primary-500",
//         secondary:
//           "bg-secondary-500 text-white hover:bg-secondary-600 focus:ring-secondary-400",
//         outline:
//           "border-2 border-primary-700 text-primary-700 hover:bg-primary-700 hover:text-white focus:ring-primary-500",
//         ghost: "text-primary-700 hover:bg-primary-50 focus:ring-primary-500",
//         accent:
//           "bg-accent-500 text-white hover:bg-accent-600 focus:ring-accent-400",
//       },
//       size: {
//         sm: "px-3 py-1.5 text-sm",
//         default: "px-6 py-3 text-base",
//         lg: "px-8 py-4 text-lg",
//       },
//     },
//     defaultVariants: {
//       variant: "primary",
//       size: "default",
//     },
//   }
// );

// export const Button = ({
//   className = "",
//   variant,
//   size,
//   children,
//   ...props
// }) => {
//   return (
//     <button
//       className={clsx(buttonVariants({ variant, size }), className)}
//       {...props}
//     >
//       {children}
//     </button>
//   );
// };
export const Button = ({
  children,
  onClick,
  className = "",
  variant = "primary",
  size = "default",
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
    outline:
      "border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white focus:ring-blue-500",
    secondary: "bg-gray-500 text-white hover:bg-gray-600 focus:ring-gray-400",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    default: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};
