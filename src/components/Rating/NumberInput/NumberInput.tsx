import React from "react";

export const NumberInput = ({label, value, onChange, min, max, step, placeholder, onBlur}: {
    label: string;
    value: number | "";
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    min: number;
    max: number;
    step: number;
    placeholder: string;
    onBlur?: () => void;
}) => {

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        const allowedKeys = ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];
        const isNumber = /[0-9]/.test(e.key);
        const isMinus = e.key === '-';

        if (!allowedKeys.includes(e.key) && !isNumber && !isMinus) {
            e.preventDefault();
        }
    }

    return (
            <div className={"flex flex-col px-5 text-center items-center w-[175px]"}>
                {label}
                <input
                        type="number"
                        className={"text-center w-[100px]"}
                        min={min}
                        max={max}
                        step={step}
                        value={value}
                        placeholder={placeholder}
                        onChange={onChange}
                        onKeyDown={handleKeyPress}
                        onBlur={onBlur}
                />
            </div>
    )
};