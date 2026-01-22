import React, {useEffect, useRef, useState} from 'react';
import './Dropdown.css';

interface DropdownOption {
    value: string;
    label: string;
}

interface DropdownProps {
    options: DropdownOption[];
    value: string;
    onChange: (option: DropdownOption) => void;
    placeholder?: string;
}

const Dropdown: React.FC<DropdownProps> = ({
                                               options,
                                               value,
                                               onChange,
                                               placeholder = 'Select...'
                                           }) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
    const [dropdownDirection, setDropdownDirection] = useState<'up' | 'down'>('down');
    const dropdownRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find(opt => opt.value === value);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
                setHighlightedIndex(-1);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        if (isOpen && menuRef.current && dropdownRef.current) {
            const menuRect = menuRef.current.getBoundingClientRect();
            const controlRect = dropdownRef.current.getBoundingClientRect();
            const spaceBelow = window.innerHeight - controlRect.bottom;
            const spaceAbove = controlRect.top;

            if (spaceBelow < menuRect.height && spaceAbove > spaceBelow) {
                setDropdownDirection('up');
            } else {
                setDropdownDirection('down');
            }
        }
    }, [isOpen]);

    useEffect(() => {
        if (isOpen && highlightedIndex >= 0 && menuRef.current) {
            const highlightedElement = menuRef.current.children[highlightedIndex] as HTMLElement;
            if (highlightedElement) {
                highlightedElement.scrollIntoView({block: 'nearest'});
            }
        }
    }, [highlightedIndex, isOpen]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (!isOpen) {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
                e.preventDefault();
                setIsOpen(true);
                setHighlightedIndex(0);
            }
            return;
        }

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setHighlightedIndex(prev =>
                        prev < options.length - 1 ? prev + 1 : prev
                );
                break;
            case 'ArrowUp':
                e.preventDefault();
                setHighlightedIndex(prev => prev > 0 ? prev - 1 : 0);
                break;
            case 'Enter':
                e.preventDefault();
                if (highlightedIndex >= 0) {
                    onChange(options[highlightedIndex]);
                    setIsOpen(false);
                    setHighlightedIndex(-1);
                }
                break;
            case 'Escape':
                setIsOpen(false);
                setHighlightedIndex(-1);
                break;
            default:
                break;
        }
    };

    const handleOptionClick = (option: DropdownOption) => {
        onChange(option);
        setIsOpen(false);
        setHighlightedIndex(-1);
    };

    return (
            <div className="dropdown-root" ref={dropdownRef}>
                <div
                        className="dropdown-control"
                        onClick={() => setIsOpen(!isOpen)}
                        onKeyDown={handleKeyDown}
                        tabIndex={0}
                >
                    {selectedOption ? selectedOption.label : placeholder}
                    <span className="dropdown-arrow"/>
                </div>
                {isOpen && (
                        <div
                                className={`dropdown-menu ${dropdownDirection === 'up' ? 'dropdown-menu-up' : ''}`}
                                ref={menuRef}
                        >
                            {options.map((option, index) => (
                                    <div
                                            key={option.value}
                                            className={`dropdown-option ${
                                                    option.value === value ? 'is-selected' : ''
                                            } ${highlightedIndex === index ? 'is-highlighted' : ''}`}
                                            onClick={() => handleOptionClick(option)}
                                            onMouseEnter={() => setHighlightedIndex(index)}
                                    >
                                        {option.label}
                                    </div>
                            ))}
                        </div>
                )}
            </div>
    );
};

export default Dropdown;