"use client"
import React, {ReactNode, useState} from 'react';
import '@/components/TabMenu/TabMenu.css';

export interface TabItem {
    label: string;
    item: ReactNode;
}

interface ITabMenuProps {
    tabs: TabItem[];
}

export default function TabMenu({tabs}: ITabMenuProps) {
    const [activeIndex, setActiveIndex] = useState<number>(0);

    return (
            <div className="tab-menu-container">
                <div className="tab-header">
                    {tabs.map((tab, index) => (
                            <button
                                    key={tab.label}
                                    className={index === activeIndex ? 'active' : ''}
                                    onClick={() => setActiveIndex(index)}
                            >
                                {tab.label}
                            </button>
                    ))}
                </div>

                <div className="tab-content" key={activeIndex}>
                    {tabs[activeIndex].item}
                </div>
            </div>
    );
}