import { clsx } from "clsx";

export const Container = ({
  children,
  className = "",
  size = "default",
  padding = "default",
  ...props
}) => {
  const sizeClasses = {
    sm: "max-w-4xl",
    default: "max-w-7xl",
    lg: "max-w-8xl",
    full: "max-w-full",
  };

  const paddingClasses = {
    none: "",
    sm: "px-4",
    default: "px-4 sm:px-6 lg:px-8",
    lg: "px-6 sm:px-8 lg:px-12",
  };

  return (
    <div
      className={clsx(
        "mx-auto",
        sizeClasses[size],
        paddingClasses[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
