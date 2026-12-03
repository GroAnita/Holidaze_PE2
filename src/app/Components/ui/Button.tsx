import Link from "next/link";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  variant?: "primary" | "secondary" | "outline";
  disabled?: boolean;
  ariaLabel?: string;
};

// Shared button. With href it renders a Link (navigation), without href a real <button> (actions).
// That way screen readers and keyboards get the right element
export default function Button({
  children,
  href,
  onClick,
  // Default "button" so it doesn't submit a form by accident. Use type="submit" in forms
  type = "button",
  className = "",
  variant = "secondary",
  disabled = false,
  ariaLabel,
}: ButtonProps) {
  const variants = {
    primary: "bg-action-background text-brand hover:bg-action-hover",
    secondary:
      "bg-secondary-background text-secondary-text hover:bg-secondary-hover",
    outline: "border-2 border-hero-text text-hero-text hover:bg-hero-text/10",
  };
  const styles = `${variants[variant]} font-manrope rounded-full px-6 py-2 font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${className}`;
  if (href) {
    return (
      <Link href={href} aria-label={ariaLabel} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={styles}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
