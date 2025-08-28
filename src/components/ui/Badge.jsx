// import { clsx } from "clsx";
// import { cva } from "class-variance-authority";

// const badgeVariants = cva("inline-flex items-center rounded-full font-medium", {
//   variants: {
//     variant: {
//       primary: "bg-primary-100 text-primary-800",
//       secondary: "bg-secondary-100 text-secondary-800",
//       accent: "bg-accent-100 text-accent-800",
//       success: "bg-green-100 text-green-800",
//       warning: "bg-yellow-100 text-yellow-800",
//       error: "bg-red-100 text-red-800",
//     },
//     size: {
//       sm: "px-2.5 py-0.5 text-xs",
//       default: "px-3 py-1 text-sm",
//       lg: "px-4 py-1.5 text-base",
//     },
//   },
//   defaultVariants: {
//     variant: "primary",
//     size: "default",
//   },
// });

// export const Badge = ({
//   className = "",
//   variant,
//   size,
//   children,
//   ...props
// }) => {
//   return (
//     <span
//       className={clsx(badgeVariants({ variant, size }), className)}
//       {...props}
//     >
//       {children}
//     </span>
//   );
// };

export const Badge = ({
  children,
  className = "",
  variant = "primary",
  size = "default",
  ...props
}) => {
  const baseClasses = "inline-flex items-center rounded-full font-medium";

  const variants = {
    primary: "bg-blue-100 text-blue-800",
    secondary: "bg-gray-100 text-gray-800",
    success: "bg-green-100 text-green-800",
    warning: "bg-yellow-100 text-yellow-800",
    error: "bg-red-100 text-red-800",
  };

  const sizes = {
    sm: "px-2.5 py-0.5 text-xs",
    default: "px-3 py-1 text-sm",
    lg: "px-4 py-1.5 text-base",
  };

  return (
    <span
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};
