import React, {useState, ReactNode} from 'react';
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
            <div>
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

                <div>
                    {tabs[activeIndex] && tabs[activeIndex].item}
                </div>
            </div>
    );
}