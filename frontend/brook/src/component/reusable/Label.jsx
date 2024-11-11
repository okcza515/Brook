import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import style from "../../styles/label.module.css";

const Label = React.forwardRef(({ className, ...props }, ref) => (
	<LabelPrimitive.Root
		ref={ref}
		className={`${style.Label} ${className}`}
		{...props}
	/>
));
Label.displayName = LabelPrimitive.Root.displayName;

export { Label };
