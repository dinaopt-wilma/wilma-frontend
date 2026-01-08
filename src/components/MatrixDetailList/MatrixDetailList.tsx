import React, {useMemo, useState} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faChevronDown, faChevronRight, faSearch, faTimes} from "@fortawesome/free-solid-svg-icons";
import "./MatrixDetailList.css";

export interface MatrixDetailItem {
    id: number;
    esrs_code: string;
    topic_name: string;
    outside_in: number;
    inside_out: number;
    is_material: boolean;
    remarks: string;
    is_ticked_off: boolean;
}

interface MatrixDetailListProps {
    data: MatrixDetailItem[];
    onClose: () => void;
    onTickOffChange: (id: number, tickedOff: boolean) => void;
}

export default function MatrixDetailList({data, onClose, onTickOffChange}: MatrixDetailListProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [categoryFilter, setCategoryFilter] = useState<string[]>(["E", "S", "G"]);
    const [materialityFilter, setMaterialityFilter] = useState<string[]>(["wesentlich", "nicht_wesentlich"]);
    const [subCategoryFilter, setSubCategoryFilter] = useState<string[]>([]);
    const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());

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
                        <table className="detail-table">
                            <thead>
                            <tr>
                                <th className="col-checkbox"></th>
                                <th className="col-esrs">ESRS</th>
                                <th className="col-topic">Thema</th>
                                <th className="col-score">Outside-In</th>
                                <th className="col-score">Inside-Out</th>
                                <th className="col-material">Wesentlich?</th>
                                <th className="col-remarks">Bemerkungen</th>
                            </tr>
                            </thead>
                            <tbody>
                            {Object.keys(groupedData).sort().map(groupKey => (
                                    <React.Fragment key={groupKey}>
                                        <tr className="group-header-row">
                                            <td colSpan={7}>
                                                <button
                                                        className="group-toggle"
                                                        onClick={() => toggleGroup(groupKey)}
                                                >
                                                    <FontAwesomeIcon
                                                            icon={expandedGroups.has(groupKey) ? faChevronDown : faChevronRight}
                                                    />
                                                    <strong>{groupKey}</strong>
                                                    <span className="group-count">({groupedData[groupKey].length})</span>
                                                </button>
                                            </td>
                                        </tr>
                                        {expandedGroups.has(groupKey) && groupedData[groupKey].map(item => (
                                                <tr key={item.id} className={item.is_ticked_off ? "ticked-off" : ""}>
                                                    <td className="col-checkbox">
                                                        <input
                                                                type="checkbox"
                                                                checked={item.is_ticked_off}
                                                                onChange={(e) => onTickOffChange(item.id, e.target.checked)}
                                                        />
                                                    </td>
                                                    <td className="col-esrs">{item.esrs_code}</td>
                                                    <td className="col-topic">{item.topic_name}</td>
                                                    <td className="col-score">{item.outside_in.toFixed(2)}</td>
                                                    <td className="col-score">{item.inside_out.toFixed(2)}</td>
                                                    <td className="col-material">
                        <span className={`material-badge ${item.is_material ? "material" : "non-material"}`}>
                          {item.is_material ? "Wesentlich" : "Nicht wesentlich"}
                        </span>
                                                    </td>
                                                    <td className="col-remarks">{item.remarks || "-"}</td>
                                                </tr>
                                        ))}
                                    </React.Fragment>
                            ))}
                            </tbody>
                        </table>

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