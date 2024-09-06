import * as React from "react";
import style from "../../styles/input.module.css";

const Input = React.forwardRef(({className, type, ...props}, ref) => {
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

export {Input};
