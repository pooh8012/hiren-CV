import { clsx } from "clsx";

export const Card = ({
  children,
  className = "",
  hover = false,
  padding = "default",
  ...props
}) => {
  const paddingClasses = {
    none: "",
    sm: "p-4",
    default: "p-6",
    lg: "p-8",
  };

  return (
    <div
      className={clsx(
        "bg-white rounded-lg shadow-lg",
        paddingClasses[padding],
        hover && "hover:shadow-xl transition-shadow duration-300",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = "" }) => (
  <div className={clsx("mb-4", className)}>{children}</div>
);

export const CardTitle = ({ children, className = "" }) => (
  <h3 className={clsx("text-xl font-semibold text-primary-700", className)}>
    {children}
  </h3>
);

export const CardContent = ({ children, className = "" }) => (
  <div className={clsx("text-gray-700", className)}>{children}</div>
);

export const CardFooter = ({ children, className = "" }) => (
  <div className={clsx("mt-4 pt-4 border-t border-gray-200", className)}>
    {children}
  </div>
);
