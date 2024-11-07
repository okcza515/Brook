import { forwardRef } from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import styles from "../../styles/select.module.css"; // Ensure CSS module is in the same directory

const Select = SelectPrimitive.Root;
const SelectGroup = SelectPrimitive.Group;
const SelectValue = SelectPrimitive.Value;

const SelectTrigger = forwardRef(({ className, children, ...props }, ref) => {
	return (
		<SelectPrimitive.Trigger
			ref={ref}
			className={`${styles.Trigger} ${className || ""}`}
			{...props}
		>
			{children}
			<SelectPrimitive.Icon asChild>
				<ChevronDown className={`${styles.Icon}`} />
			</SelectPrimitive.Icon>
		</SelectPrimitive.Trigger>
	);
});

SelectTrigger.displayName = "SelectTrigger";

const SelectScrollUpButton = forwardRef(({ className, ...props }, ref) => {
	return (
		<SelectPrimitive.ScrollUpButton
			ref={ref}
			className={`${styles.ScrollButton} ${className || ""}`}
			{...props}
		>
			<ChevronUp className={styles.Icon} />
		</SelectPrimitive.ScrollUpButton>
	);
});

SelectScrollUpButton.displayName = "SelectScrollUpButton";

const SelectScrollDownButton = forwardRef(({ className, ...props }, ref) => {
	return (
		<SelectPrimitive.ScrollDownButton
			ref={ref}
			className={`${styles.ScrollButton} ${className || ""}`}
			{...props}
		>
			<ChevronDown className={styles.Icon} />
		</SelectPrimitive.ScrollDownButton>
	);
});

SelectScrollDownButton.displayName = "SelectScrollDownButton";

const SelectContent = forwardRef(({ className, children, ...props }, ref) => {
	return (
		<SelectPrimitive.Portal>
			<SelectPrimitive.Content
				ref={ref}
				className={`${styles.Content} ${className || ""}`}
				{...props}
			>
				<SelectScrollUpButton />
				<SelectPrimitive.Viewport className={`${styles.Viewport}`}>
					{children}
				</SelectPrimitive.Viewport>
				<SelectScrollDownButton />
			</SelectPrimitive.Content>
		</SelectPrimitive.Portal>
	);
});

SelectContent.displayName = "SelectContent";

const SelectLabel = forwardRef(({ className, ...props }, ref) => {
	return (
		<SelectPrimitive.Label
			ref={ref}
			className={`${styles.Label} ${className || ""}`}
			{...props}
		/>
	);
});

SelectLabel.displayName = "SelectLabel";

// TODO - Need more work
const SelectItem = forwardRef(({ className, children, ...props }, ref) => {
	return (
		<SelectPrimitive.Item
			ref={ref}
			className={`${styles.Item} ${className || ""}`}
			{...props}
		>
			<SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
			<SelectPrimitive.ItemIndicator className={styles.ItemIndicator}>
				<Check className={styles.Icon} />
			</SelectPrimitive.ItemIndicator>
		</SelectPrimitive.Item>
	);
});

SelectItem.displayName = "SelectItem";

const SelectSeparator = forwardRef(({ className, ...props }, ref) => {
	return (
		<SelectPrimitive.Separator
			ref={ref}
			className={`${styles.Separator} ${className || ""}`}
			{...props}
		/>
	);
});

SelectSeparator.displayName = "SelectSeparator";

const defaultSelectData = [
	{
		label: "Option 1",
		value: "option 1",
	},
	{
		label: "Option 2",
		value: "option 2",
	},
	{
		label: "Option 3",
		value: "option 3",
	},
	{
		label: "Option 4",
		value: "option 4",
	},
	{
		label: "Option 5",
		value: "option 5",
	},
];

const SelectComponent = forwardRef(
	(
		{
			placeholder = "select placeholder",
			options = defaultSelectData,
			...props
		},
		ref
	) => {
		return (
			<Select {...props}>
				<SelectTrigger ref={ref}>
					<SelectValue placeholder={placeholder} />
				</SelectTrigger>
				<SelectContent>
					<SelectGroup>
						{options.map((option) => (
							<SelectItem
								ref={option.ref ? option.ref : undefined}
								value={option.value}
							>
								{option.label}
							</SelectItem>
						))}
					</SelectGroup>
				</SelectContent>
			</Select>
		);
	}
);

SelectComponent.displayName = "SelectComponent";

export default SelectComponent;

export {
	Select,
	SelectGroup,
	SelectValue,
	SelectTrigger,
	SelectContent,
	SelectLabel,
	SelectItem,
	SelectSeparator,
	SelectScrollUpButton,
	SelectScrollDownButton,
};
