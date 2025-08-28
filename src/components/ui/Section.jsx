import { clsx } from "clsx";
import { Container } from "./Container";
import { useIntersection } from "../../hooks/useIntersection";

export const Section = ({
  children,
  className = "",
  background = "white",
  padding = "default",
  animate = true,
  id,
  ...props
}) => {
  const { elementRef, hasIntersected } = useIntersection();

  const backgroundClasses = {
    white: "bg-white",
    light: "bg-light",
    primary: "bg-primary-50",
    accent: "bg-accent-50",
    gradient: "gradient-bg",
  };

  const paddingClasses = {
    none: "",
    sm: "py-8",
    default: "py-12 md:py-16",
    lg: "py-16 md:py-20",
    xl: "py-20 md:py-24",
  };

  return (
    <section
      ref={elementRef}
      id={id}
      className={clsx(
        backgroundClasses[background],
        paddingClasses[padding],
        animate && hasIntersected && "animate-fade-in",
        className
      )}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  );
};

export const SectionHeader = ({
  title,
  subtitle,
  description,
  className = "",
  centered = true,
}) => {
  return (
    <div
      className={clsx("mb-8 md:mb-12", centered && "text-center", className)}
    >
      {subtitle && (
        <p className="text-primary-600 font-medium mb-2 text-sm uppercase tracking-wide">
          {subtitle}
        </p>
      )}
      {title && <h2 className="heading-primary">{title}</h2>}
      {description && (
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">{description}</p>
      )}
    </div>
  );
};
