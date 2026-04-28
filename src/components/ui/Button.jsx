import { forwardRef } from "react";

/**
 * Reusable Button with multiple variants
 * @param {string} variant - 'primary' | 'secondary' | 'danger' | 'ghost' | 'small'
 * @param {boolean} loading - show loading state
 * @param {boolean} fullWidth - stretch to container width
 */
export const Button = forwardRef(function Button(
  {
    children,
    variant = "primary",
    loading = false,
    disabled = false,
    fullWidth = false,
    type = "button",
    onClick,
    className = "",
    ...props
  },
  ref
) {
  const baseClass = "btn";
  const variantClass = `btn--${variant}`;
  const widthClass = fullWidth ? "btn--full" : "";
  const stateClass = loading || disabled ? "btn--disabled" : "";

  return (
    <button
      ref={ref}
      type={type}
      className={`${baseClass} ${variantClass} ${widthClass} ${stateClass} ${className}`.trim()}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading ? <span className="btn__spinner" /> : children}
    </button>
  );
});

