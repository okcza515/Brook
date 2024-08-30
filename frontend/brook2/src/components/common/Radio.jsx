import * as React from "react";
import {CheckIcon} from "@radix-ui/react-icons";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import style from "../../styles/radio.module.css";

const RadioGroup = React.forwardRef(({className, ...props}, ref) => {
  return (
    <RadioGroupPrimitive.Root
      className={`${style.radioGroup} ${className}`}
      {...props}
      ref={ref}
    />
  );
});
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName;

const RadioGroupItem = React.forwardRef(({className, ...props}, ref) => {
  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      className={`${style.radioItem} ${className}`}
      {...props}>
      <RadioGroupPrimitive.Indicator className={style.indicator}>
        <CheckIcon className={style.indicatorIcon} />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
});
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName;

export {RadioGroup, RadioGroupItem};
