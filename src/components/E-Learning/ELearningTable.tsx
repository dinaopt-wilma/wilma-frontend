import React from 'react';
import '@/components/E-Learning/ELearningTable.css';

export interface ELearningColumnItem {
    header: string;
    description?: string;
}

export interface ELearningTableColumn {
    title: string;
    color: string;
    items: ELearningColumnItem[];
}

export interface ELearningTableSideLabel {
    text: string;
    color: string;
}

export interface ELearningTableProps {
    columns: ELearningTableColumn[];
    sideLabel?: ELearningTableSideLabel;
}

export default function ELearningTable({columns = [], sideLabel}: ELearningTableProps) {
    if (!columns || columns.length === 0) {
        return null;
    }

    return (
            <div className="e-learning-table-wrapper">
                {sideLabel && (
                        <div
                                className="e-learning-side-label"
                                style={{backgroundColor: sideLabel.color}}
                        >
                            <h3 className="e-learning-side-label-text">
                                {sideLabel.text}
                            </h3>
                        </div>
                )}
                <div
                        className="e-learning-table-grid"
                        style={{gridTemplateColumns: `repeat(${columns.length}, 1fr)`}}
                >
                    {columns.map((col, idx) => {
                        const isFirst = idx === 0;
                        const isLast = idx === columns.length - 1;
                        return (
                                <div
                                        key={`header-${idx}`}
                                        className={`e-learning-grid-header ${isFirst ?
                                                'e-learning-first' : ''} ${isLast ? 'e-learning-last' : ''}`}
                                >
                                    <div
                                            className="e-learning-header-box"
                                            style={{backgroundColor: col.color}}
                                    >
                                        {col.title}
                                    </div>
                                </div>
                        );
                    })}

                    {columns.map((col, idx) => {
                        const isFirst = idx === 0;
                        const isLast = idx === columns.length - 1;
                        return (
                                <div
                                        key={`body-${idx}`}
                                        className={`e-learning-grid-body ${isFirst ?
                                                'e-learning-first' : ''} ${isLast ? 'e-learning-last' : ''}`}
                                >
                                    {col.items.map((item, itemIdx) => (
                                            <div
                                                    className="e-learning-item-box"
                                                    key={itemIdx}
                                                    style={{backgroundColor: col.color}}
                                            >
                                                <div className="e-learning-item-header">{item.header}</div>
                                                {item.description &&
                                                        <div>{item.description}</div>
                                                }
                                            </div>
                                    ))}
                                </div>
                        );
                    })}
                </div>
            </div>
    );
}