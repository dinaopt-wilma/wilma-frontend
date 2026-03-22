import React, {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import './Dropdown.css';

export interface DropdownOption {
    value: string | number;
    label: string;
}

interface DropdownProps {
    options: DropdownOption[];
    value: string | number;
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
    const [menuPosition, setMenuPosition] = useState<{ top: number; left: number; width: number }>({
        top: 0,
        left: 0,
        width: 0
    });
    const dropdownRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find(opt => String(opt.value) === String(value));

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;

            if (dropdownRef.current && !dropdownRef.current.contains(target) && menuRef.current && !menuRef.current.contains(target)) {
                setIsOpen(false);
                setHighlightedIndex(-1);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        const updatePosition = () => {
            if (isOpen && dropdownRef.current && menuRef.current) {
                const rect = dropdownRef.current.getBoundingClientRect();
                const spaceBelow = window.innerHeight - rect.bottom;
                const spaceAbove = rect.top;
                const menuHeight = menuRef.current.offsetHeight || 200;

                if (spaceBelow < menuHeight && spaceAbove > spaceBelow) {
                    setDropdownDirection('up');
                    setMenuPosition({
                        top: rect.top + window.scrollY - menuHeight,
                        left: rect.left + window.scrollX,
                        width: rect.width
                    });
                } else {
                    setDropdownDirection('down');
                    setMenuPosition({
                        top: rect.bottom + window.scrollY,
                        left: rect.left + window.scrollX,
                        width: rect.width
                    });
                }
            }
        };

        if (isOpen) {
            updatePosition();
            window.addEventListener('scroll', updatePosition, true);
            window.addEventListener('resize', updatePosition);
        }

        return () => {
            window.removeEventListener('scroll', updatePosition, true);
            window.removeEventListener('resize', updatePosition);
        };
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

    const menuContent = isOpen ? (
            <div
                    className={`dropdown-menu ${dropdownDirection === 'up' ? 'dropdown-menu-up' : ''}`}
                    ref={menuRef}
                    style={{
                        position: 'fixed',
                        top: `${menuPosition.top}px`,
                        left: `${menuPosition.left}px`,
                        width: `${menuPosition.width}px`,
                    }}
            >
                {options.map((option, index) => (
                        <div
                                key={option.value}
                                className={`dropdown-option ${String(option.value) === String(value) ? 'is-selected' : ''
                                } ${highlightedIndex === index ? 'is-highlighted' : ''}`}
                                onClick={() => handleOptionClick(option)}
                                onMouseEnter={() => setHighlightedIndex(index)}
                        >
                            {option.label}
                        </div>
                ))}
            </div>
    ) : null;

    return (
            <>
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
                </div>
                {menuContent && createPortal(menuContent, document.body)}
            </>
    );
};

export default Dropdown;