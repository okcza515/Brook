import * as React from "react";
import style from "../../styles/input.module.css";

/**
 * A reusable `Input` component that supports forwarding refs and custom styles.
 *
 * @param {Object} props - Props for the Input component.
 * @param {string} [props.className] - Additional CSS class names to apply to the input.
 * @param {string} [props.type] - The type attribute for the input (e.g., "text", "password", "email").
 * @param {React.Ref<HTMLInputElement>} ref - A forwarded ref for the input element.
 * @returns {JSX.Element} The rendered input element.
 */
const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={`${style.input} ${className}`}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };