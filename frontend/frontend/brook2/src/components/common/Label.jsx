import {forwardRef} from "react";

const Label = forwardRef(({className, ...props}, ref) => {
  return <label className={` ${className}`} ref={ref} {...props} />;
});

Label.displayName = "Label";

export {Label};
