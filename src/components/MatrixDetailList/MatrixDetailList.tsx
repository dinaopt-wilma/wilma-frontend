import React, {useEffect, useMemo, useState} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faChevronDown, faChevronRight, faSearch, faTimes} from "@fortawesome/free-solid-svg-icons";
import "./MatrixDetailList.css";

export interface IRORating {
    iro_name: string;
    iro_type: string;
    rating: rating;
}

export interface MatrixDetailItem {
    id: number;
    esrs_code: string;
    topic_name: string;
    outside_in: number;
    inside_out: number;
    is_material: boolean;
    remarks: string;
    iros: IRORating[];
}

interface MatrixDetailListProps {
    data: MatrixDetailItem[];
    onClose: () => void;
}

export default function MatrixDetailList({data, onClose}: MatrixDetailListProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [categoryFilter, setCategoryFilter] = useState<string[]>(["E", "S", "G"]);
    const [materialityFilter, setMaterialityFilter] = useState<string[]>(["wesentlich", "nicht_wesentlich"]);
    const [subCategoryFilter, setSubCategoryFilter] = useState<string[]>([]);
    const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());

    useEffect(() => {
        const handleKeyDown = (event: any) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    const allSubCategories = useMemo(() => {
        const subs = new Set<string>();
        data.forEach(item => {
            const match = item.esrs_code.match(/^[ESG]\d+/);
            if (match) subs.add(match[0]);
        });
        return Array.from(subs).sort();
    }, [data]);

    const filteredData = useMemo(() => {
        return data.filter(item => {
            const category = item.esrs_code[0];
            if (!categoryFilter.includes(category)) return false;

            const subCat = item.esrs_code.match(/^[ESG]\d+/)?.[0];
            if (subCategoryFilter.length > 0 && (!subCat || !subCategoryFilter.includes(subCat))) return false;

            const materialKey = item.is_material ? "wesentlich" : "nicht_wesentlich";
            if (!materialityFilter.includes(materialKey)) return false;

            if (searchQuery.trim()) {
                const query = searchQuery.toLowerCase();
                return item.topic_name.toLowerCase().includes(query) ||
                        item.esrs_code.toLowerCase().includes(query);
            }

            return true;
        });
    }, [data, searchQuery, categoryFilter, materialityFilter, subCategoryFilter]);

    const groupedData = useMemo(() => {
        const groups: { [key: string]: MatrixDetailItem[] } = {};
        filteredData.forEach(item => {
            const match = item.esrs_code.match(/^[ESG]\d+/);
            const groupKey = match ? match[0] : "Other";
            if (!groups[groupKey]) groups[groupKey] = [];
            groups[groupKey].push(item);
        });
        return groups;
    }, [filteredData]);

    const getGroupName = (groupKey: string) => {
        const items = groupedData[groupKey];
        if (items && items.length > 0) {
            const firstItem = items[0];
            const parts = firstItem.topic_name.split(' - ');
            return parts.length > 1 ? parts[0] : firstItem.topic_name;
        }
        return groupKey;
    };

    const toggleGroup = (groupKey: string) => {
        const newExpanded = new Set(expandedGroups);
        if (newExpanded.has(groupKey)) {
            newExpanded.delete(groupKey);
        } else {
            newExpanded.add(groupKey);
        }
        setExpandedGroups(newExpanded);
    };

    const toggleCategoryFilter = (cat: string) => {
        setCategoryFilter(prev =>
                prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
        );
    };

    const toggleMaterialityFilter = (mat: string) => {
        setMaterialityFilter(prev =>
                prev.includes(mat) ? prev.filter(m => m !== mat) : [...prev, mat]
        );
    };

    const toggleSubCategoryFilter = (sub: string) => {
        setSubCategoryFilter(prev =>
                prev.includes(sub) ? prev.filter(s => s !== sub) : [...prev, sub]
        );
    };

    return (
            <div className="matrix-detail-overlay">
                <div className="matrix-detail-modal">
                    <div className="modal-header">
                        <h2>Matrix Detailliste</h2>
                        <button className="close-button" onClick={onClose}>
                            <FontAwesomeIcon icon={faTimes}/>
                        </button>
                    </div>

                    <div className="modal-filters">
                        <div className="search-bar">
                            <FontAwesomeIcon icon={faSearch} className="search-icon"/>
                            <input
                                    type="text"
                                    placeholder="Thema oder Code suchen..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className="filter-section">
                            <div className="filter-group">
                                <label>Kategorie:</label>
                                <div className="filter-options">
                                    {["E", "S", "G"].map(cat => (
                                            <label key={cat} className="filter-checkbox">
                                                <input
                                                        type="checkbox"
                                                        checked={categoryFilter.includes(cat)}
                                                        onChange={() => toggleCategoryFilter(cat)}
                                                />
                                                <span>{cat}</span>
                                            </label>
                                    ))}
                                </div>
                            </div>

                            <div className="filter-group">
                                <label>ESRS:</label>
                                <div className="filter-options filter-options-scrollable">
                                    {allSubCategories.map(sub => (
                                            <label key={sub} className="filter-checkbox">
                                                <input
                                                        type="checkbox"
                                                        checked={subCategoryFilter.includes(sub)}
                                                        onChange={() => toggleSubCategoryFilter(sub)}
                                                />
                                                <span>{sub}</span>
                                            </label>
                                    ))}
                                </div>
                            </div>

                            <div className="filter-group">
                                <label>Wesentlichkeit:</label>
                                <div className="filter-options">
                                    <label className="filter-checkbox">
                                        <input
                                                type="checkbox"
                                                checked={materialityFilter.includes("wesentlich")}
                                                onChange={() => toggleMaterialityFilter("wesentlich")}
                                        />
                                        <span>Wesentlich</span>
                                    </label>
                                    <label className="filter-checkbox">
                                        <input
                                                type="checkbox"
                                                checked={materialityFilter.includes("nicht_wesentlich")}
                                                onChange={() => toggleMaterialityFilter("nicht_wesentlich")}
                                        />
                                        <span>Nicht wesentlich</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="modal-content">
                        {Object.keys(groupedData).sort().map(groupKey => (
                                <div key={groupKey} className="topic-group">
                                    <div className="topic-header" onClick={() => toggleGroup(groupKey)}>
                                        <div className="topic-header-left">
                                            <FontAwesomeIcon
                                                    icon={expandedGroups.has(groupKey) ? faChevronDown : faChevronRight}
                                            />
                                            <strong>{groupKey} - {getGroupName(groupKey)}</strong>
                                            <span className="group-count">({groupedData[groupKey][0].iros.length} IROs)</span>
                                        </div>
                                        <div className="topic-header-right">
                                            <span className="topic-score">Inside-Out: {groupedData[groupKey][0]?.inside_out.toFixed(2)}</span>
                                            <span className="topic-score">Outside-In: {groupedData[groupKey][0]?.outside_in.toFixed(2)}</span>
                                            <span className={`material-badge ${groupedData[groupKey][0]?.is_material ? "material" : "non-material"}`}>
                                            {groupedData[groupKey][0]?.is_material ? "Wesentlich" : "Nicht wesentlich"}
                                        </span>
                                        </div>
                                    </div>

                                    {expandedGroups.has(groupKey) && (
                                            <div className="topic-content">
                                                {groupedData[groupKey].map(item => (
                                                        <div key={item.id} className="topic-item">
                                                            <table className="iro-table">
                                                                <thead>
                                                                <tr>
                                                                    <th>IRO</th>
                                                                    <th>Typ</th>
                                                                    <th>Potenzielles Ausmaß</th>
                                                                    <th>Ausmaß</th>
                                                                    <th>Umfang</th>
                                                                    <th>Schweregrad</th>
                                                                    <th>Unabänderlichkeit</th>
                                                                    <th>Eintrittswahrscheinlichkeit</th>
                                                                </tr>
                                                                </thead>
                                                                <tbody>
                                                                {item.iros.map(iro => (
                                                                        <tr key={iro.rating.id}>
                                                                            <td>{iro.iro_name}</td>
                                                                            <td>{iro.iro_type}</td>
                                                                            <td>{iro.rating.financial_impact ?? '-'}</td>
                                                                            <td>{iro.rating.impact_extent ?? '-'}</td>
                                                                            <td>{iro.rating.impact_scope ?? '-'}</td>
                                                                            <td>{iro.rating.impact_severity ?? '-'}</td>
                                                                            <td>{iro.rating.impact_immutability ?? '-'}</td>
                                                                            <td>{iro.rating.financial_probability ?? iro.rating.impact_probability}</td>
                                                                        </tr>
                                                                ))}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                ))}
                                            </div>
                                    )}
                                </div>
                        ))}

                        {Object.keys(groupedData).length === 0 && (
                                <div className="no-results">
                                    Keine Ergebnisse gefunden
                                </div>
                        )}
                    </div>
                </div>
            </div>
    );
}