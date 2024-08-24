import React, {forwardRef} from "react";
import {Slot, Slottable} from "@radix-ui/react-slot";
import styles from "../../styles/button.module.css";

/**
 * A customizable Button component that can render as a button or a Radix Slot element.
 *
 * @param {Object} props - The properties to apply to the button component.
 * @param {boolean} [props.asChild=false] - If true, the button will be rendered as a `Slot` component from Radix UI. If false, it will be rendered as a `button` element.
 * @param {React.ReactNode} [props.children] - The content to be rendered inside the button.
 * @param {React.ReactNode} [props.leftElement] - Optional element to be rendered on the left side of the button content.
 * @param {React.ReactNode} [props.rightElement] - Optional element to be rendered on the right side of the button content.
 * @param {string} [props.className] - Optional additional CSS class names to apply to the button.
 * @param {'default' | 'outline'} [props.varients='default'] - Determines the style variant of the button. Can be 'default' or 'outline'.
 * @param {React.ButtonHTMLAttributes<HTMLButtonElement>} [props...rest] - Any additional properties that are valid on a `button` element, or on the `Slot` component.
 * @returns {React.ReactElement} The rendered button component.
 */
const Button = forwardRef(
  (
    {
      asChild,
      children,
      leftElement,
      rightElement,
      className,
      varients = "default",
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    const varient = varients === "outline" ? styles.outline : styles.default;

    return (
      <Comp
        ref={ref}
        className={`${styles.btn} ${varient} ${className}`}
        {...props}>
        {leftElement}
        <Slottable>{children}</Slottable>
        {rightElement}
      </Comp>
    );
  }
);

Button.displayName = "Button";

export default Button;
