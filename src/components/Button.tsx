import { ButtonHTMLAttributes, FC } from "react";
import classNames from "classnames";

export interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary";
}

const Button: FC<IButtonProps> = (props) => {
    const { disabled, children, className, variant = "primary", ...rest } = props;
    return (
        <button
            className={classNames(
                "rounded-xs border",
                {
                    "border border-blue-800 bg-blue-800 text-white cursor-pointer": !disabled && variant == "primary",
                    "text-blue-800 border border-blue-800 bg-white cursor-pointer": !disabled && variant == "secondary",
                    "text-gray-400 cursor-not-allowed border-gray-400": disabled,
                },
                className
            )}
            disabled={disabled}
            {...rest}
        >
            {children}
        </button>
    );
};

export default Button;
