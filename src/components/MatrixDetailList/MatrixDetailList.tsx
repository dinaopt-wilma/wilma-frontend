import React, {useEffect, useMemo, useState} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faChevronDown, faChevronUp, faSearch, faTimes} from "@fortawesome/free-solid-svg-icons";
import "./MatrixDetailList.css";
import {TopicType} from "@/types/topic";

export interface IRORating {
    iro_name: string;
    iro_type: string;
    rating: rating;
}

export interface MatrixDetailItem {
    id: number;
    esrs_code: string;
    type: TopicType;
    topic_name: string;
    outside_in: number;
    inside_out: number;
    is_material: boolean;
    remarks: string;
    iros: IRORating[];
}

interface MatrixDetailListProps {
    data: MatrixDetailItem[];
    level: TopicType;
    onClose: () => void;
}

export default function MatrixDetailList({data, level, onClose}: MatrixDetailListProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [materialityFilter, setMaterialityFilter] = useState<string[]>(["wesentlich", "nicht_wesentlich"]);
    const [subCategoryFilter, setSubCategoryFilter] = useState<string[]>([]);
    const [iroTypeFilter, setIroTypeFilter] = useState<string[]>(["Chance", "Risiko", "Auswirkung"]);
    const [typeFilter, setTypeFilter] = useState<TopicType[]>([]);
    const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());
    const [openDropdowns, setOpenDropdowns] = useState<Set<string>>(new Set(["E", "S", "G"]));
    const [showFilters, setShowFilters] = useState<boolean>(false);

    useEffect(() => {
        if (level === TopicType.VSME_EXTRA) {
            setTypeFilter([TopicType.VSME_BASE, TopicType.VSME_EXTRA, TopicType.VSME_CUSTOM]);
        } else if (level === TopicType.VSME_BASE) {
            setTypeFilter([TopicType.VSME_BASE, TopicType.VSME_CUSTOM]);
        }
    }, [level]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    const subCategoriesByParent = useMemo(() => {
        const map: Record<string, string[]> = {E: [], S: [], G: []};
        data.forEach(item => {
            const match = item.esrs_code.match(/^([ESG][A-Z-]*\d+)/);
            if (match) {
                const parent = match[1][0];
                if (!map[parent].includes(match[1])) map[parent].push(match[1]);
            }
        });
        Object.keys(map).forEach(k => map[k].sort());
        return map;
    }, [data]);

    useEffect(() => {
        const allSubs = Object.values(subCategoriesByParent).flat();
        if (allSubs.length) setSubCategoryFilter(allSubs);
    }, [subCategoriesByParent]);

    const toggleParent = (parent: string) => {
        const children = subCategoriesByParent[parent];
        const hasAny = children.some(c => subCategoryFilter.includes(c));
        setSubCategoryFilter(prev => hasAny ? prev.filter(s => !children.includes(s)) : Array.from(new Set([...prev, ...children])));
    };

    const toggleChild = (child: string) => {
        setSubCategoryFilter(prev => prev.includes(child) ? prev.filter(s => s !== child) : [...prev, child]);
    };

    const toggleDropdown = (parent: string) => {
        setOpenDropdowns(prev => {
            const next = new Set(prev);
            next.has(parent) ? next.delete(parent) : next.add(parent);
            return next;
        });
    };

    const toggleIroTypeFilter = (type: string) => {
        setIroTypeFilter(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]);
    };

    const toggleTypeFilter = (type: TopicType) => {
        setTypeFilter(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]);
    };

    const sortGroupKeys = (keys: string[]) => {
        return keys.sort((a, b) => {
            const letterMatchA = a.match(/^([ESG])/);
            const letterMatchB = b.match(/^([ESG])/);

            const letterA = letterMatchA?.[1] || '';
            const letterB = letterMatchB?.[1] || '';

            const letterOrder: Record<string, number> = {'E': 0, 'S': 1, 'G': 2};

            if (letterA && letterB) {
                const letterComparison = letterOrder[letterA] - letterOrder[letterB];
                if (letterComparison !== 0) return letterComparison;
            }

            const subLetterA = a.match(/-([A-Z])/)?.[1] || '';
            const subLetterB = b.match(/-([A-Z])/)?.[1] || '';

            const subLetterComparison = subLetterA.localeCompare(subLetterB);
            if (subLetterComparison !== 0) return subLetterComparison;

            const numberA = parseInt(a.match(/\d+/)?.[0] || '0');
            const numberB = parseInt(b.match(/\d+/)?.[0] || '0');

            return numberA - numberB;
        });
    };

    const filteredData = useMemo(() => {
        return data.filter(item => {
            if (level !== TopicType.ESRS && !typeFilter.includes(item.type)) return false;

            if (subCategoryFilter.length < 1) return false;
            const subCat = item.esrs_code.match(/^[ESG][A-Z-]*\d+/)?.[0];
            if (subCategoryFilter.length > 0 && (!subCat || !subCategoryFilter.includes(subCat))) return false;

            const materialKey = item.is_material ? "wesentlich" : "nicht_wesentlich";
            if (!materialityFilter.includes(materialKey)) return false;

            if (searchQuery.trim()) {
                const query = searchQuery.toLowerCase();
                return item.topic_name.toLowerCase().includes(query) || item.esrs_code.toLowerCase().includes(query);
            }
            return true;
        });
    }, [data, searchQuery, materialityFilter, subCategoryFilter, typeFilter, level]);

    const groupedData = useMemo<Record<string, MatrixDetailItem>>(() => {
        const groups: Record<string, MatrixDetailItem> = {};
        filteredData.forEach(item => {
            const match = item.esrs_code.match(/^[ESG][A-Z-]*\d+/);
            const groupKey = match ? match[0] : "Other";

            const filteredIros = item.iros
                    .filter(iro => iroTypeFilter.includes(iro.iro_type))
                    .sort((a, b) => {
                        const typeOrder = ["Chance", "Risiko", "Auswirkung"];
                        const typeCompare = typeOrder.indexOf(a.iro_type) - typeOrder.indexOf(b.iro_type);
                        if (typeCompare !== 0) return typeCompare;
                        return a.iro_name.localeCompare(b.iro_name);
                    });

            groups[groupKey] = {...item, iros: filteredIros};
        });
        return groups;
    }, [filteredData, iroTypeFilter]);

    const getGroupName = (item: MatrixDetailItem) => {
        const parts = item.topic_name.split(" - ");
        return parts.length > 1 ? parts[0] : item.topic_name;
    };

    const toggleGroup = (groupKey: string) => {
        setExpandedGroups(prev => {
            const next = new Set(prev);
            next.has(groupKey) ? next.delete(groupKey) : next.add(groupKey);
            return next;
        });
    };

    const toggleMaterialityFilter = (mat: string) => {
        setMaterialityFilter(prev => prev.includes(mat) ? prev.filter(m => m !== mat) : [...prev, mat]);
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
                            <input type="text" placeholder="Thema oder Code suchen..." value={searchQuery}
                                   onChange={e => setSearchQuery(e.target.value)}/>
                        </div>
                        <div onClick={() => setShowFilters(!showFilters)} style={{cursor: 'pointer'}}>
                            <FontAwesomeIcon icon={showFilters ? faChevronDown : faChevronUp}/> Filter
                        </div>
                        {
                                showFilters && (
                                        <div className="filter-section">
                                            <div className="filter-group">
                                                <label>Code:</label>
                                                <div className="filter-options">
                                                    {["E", "S", "G"].map(parent => {
                                                        const children = subCategoriesByParent[parent];
                                                        const anySelected = children.some(c => subCategoryFilter.includes(c));
                                                        return (
                                                                <div key={parent} className="filter-dropdown">
                                                                    <div className="filter-checkbox">
                                                        <span onClick={() => toggleDropdown(parent)}>
                                                            <FontAwesomeIcon
                                                                    icon={openDropdowns.has(parent) ? faChevronDown : faChevronUp}/>
                                                        </span>
                                                                        <input type="checkbox" checked={anySelected}
                                                                               onChange={() => toggleParent(parent)}/>
                                                                        <span>
                                                            {parent === "E" && <><b>E</b>nvironment (<b>E</b>)</>}
                                                                            {parent === "S" && <><b>S</b>ocial (<b>S</b>)</>}
                                                                            {parent === "G" && <><b>G</b>overnance
                                                                                (<b>G</b>)</>}
                                                        </span>
                                                                    </div>
                                                                    {openDropdowns.has(parent) && (
                                                                            <div className="filter-options filter-options-scrollable"
                                                                                 style={{paddingLeft: 31}}>
                                                                                {children.map(sub => (
                                                                                        <label key={sub}
                                                                                               className="filter-checkbox">
                                                                                            <input type="checkbox"
                                                                                                   checked={subCategoryFilter.includes(sub)}
                                                                                                   onChange={() => toggleChild(sub)}/>
                                                                                            <span>{sub}</span>
                                                                                        </label>
                                                                                ))}
                                                                            </div>
                                                                    )}
                                                                </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>

                                            <div className="filter-group">
                                                <label>Wesentlichkeit:</label>
                                                <div className="filter-options">
                                                    <label className="filter-checkbox">
                                                        <input type="checkbox"
                                                               checked={materialityFilter.includes("wesentlich")}
                                                               onChange={() => toggleMaterialityFilter("wesentlich")}/>
                                                        <span>Wesentlich</span>
                                                    </label>
                                                    <label className="filter-checkbox">
                                                        <input type="checkbox"
                                                               checked={materialityFilter.includes("nicht_wesentlich")}
                                                               onChange={() => toggleMaterialityFilter("nicht_wesentlich")}/>
                                                        <span>Nicht wesentlich</span>
                                                    </label>
                                                </div>
                                            </div>

                                            {level !== TopicType.ESRS && (
                                                    <div className="filter-group">
                                                        <label>Themen:</label>
                                                        <div className="filter-options">
                                                            <label className="filter-checkbox">
                                                                <input type="checkbox"
                                                                       checked={typeFilter.includes(TopicType.VSME_BASE)}
                                                                       onChange={() => toggleTypeFilter(TopicType.VSME_BASE)}/>
                                                                <span>VSME Basis</span>
                                                            </label>
                                                            {level === TopicType.VSME_EXTRA && (
                                                                    <label className="filter-checkbox">
                                                                        <input type="checkbox"
                                                                               checked={typeFilter.includes(TopicType.VSME_EXTRA)}
                                                                               onChange={() => toggleTypeFilter(TopicType.VSME_EXTRA)}/>
                                                                        <span>VSME Umfassend</span>
                                                                    </label>
                                                            )}
                                                            <label className="filter-checkbox">
                                                                <input type="checkbox"
                                                                       checked={typeFilter.includes(TopicType.VSME_CUSTOM)}
                                                                       onChange={() => toggleTypeFilter(TopicType.VSME_CUSTOM)}/>
                                                                <span>Eigene Themen</span>
                                                            </label>
                                                        </div>
                                                    </div>
                                            )}

                                            <div className="filter-group">
                                                <label>IRO-Typ:</label>
                                                <div className="filter-options">
                                                    <label className="filter-checkbox">
                                                        <input type="checkbox" checked={iroTypeFilter.includes("Chance")}
                                                               onChange={() => toggleIroTypeFilter("Chance")}/>
                                                        <span>Chance</span>
                                                    </label>
                                                    <label className="filter-checkbox">
                                                        <input type="checkbox" checked={iroTypeFilter.includes("Risiko")}
                                                               onChange={() => toggleIroTypeFilter("Risiko")}/>
                                                        <span>Risiko</span>
                                                    </label>
                                                    <label className="filter-checkbox">
                                                        <input type="checkbox" checked={iroTypeFilter.includes("Auswirkung")}
                                                               onChange={() => toggleIroTypeFilter("Auswirkung")}/>
                                                        <span>Auswirkung</span>
                                                    </label>
                                                </div>
                                            </div>
                                        </div>

                                )
                        }
                    </div>

                    <div className="modal-content">
                        {sortGroupKeys(Object.keys(groupedData))
                                .map(groupKey => {
                                    const item = groupedData[groupKey];
                                    return (
                                            <div key={groupKey} className="topic-group">
                                                <div className="topic-header" onClick={() => toggleGroup(groupKey)}>
                                                    <div className="topic-header-left">
                                                        <FontAwesomeIcon
                                                                icon={expandedGroups.has(groupKey) ? faChevronDown : faChevronUp}/>
                                                        <strong>{groupKey} -{" "}{getGroupName(item)}</strong>
                                                        <span className="group-count">({item.iros.length} IRO{item.iros.length !== 1 && "s"})</span>
                                                    </div>

                                                    <div className="topic-header-right">
                                                        <span className="topic-score">Inside-Out:{" "}{item.inside_out.toFixed(2)}</span>
                                                        <span className="topic-score">Outside-In:{" "}{item.outside_in.toFixed(2)}</span>
                                                        <span className={`material-badge ${item.is_material ? "material" : "non-material"}`}>
                                                        {item.is_material ? "Wesentlich" : "Nicht wesentlich"}
                                                    </span>
                                                    </div>
                                                </div>

                                                {expandedGroups.has(groupKey) && (
                                                        <div className="topic-content">
                                                            <table className="iro-table">
                                                                <thead>
                                                                <tr>
                                                                    <th>IRO</th>
                                                                    <th>Typ</th>
                                                                    <th>Art</th>
                                                                    <th>Ausmaß</th>
                                                                    <th>Umfang</th>
                                                                    <th>Schweregrad</th>
                                                                    <th>Unabänderlichkeit</th>
                                                                    <th>Eintrittswahrscheinlichkeit</th>
                                                                    <th>Bemerkungen</th>
                                                                </tr>
                                                                </thead>
                                                                <tbody>
                                                                {item.iros.map(iro => (
                                                                        <tr key={iro.rating.id}>
                                                                            <td>{iro.iro_name}</td>
                                                                            <td>{iro.iro_type === "Auswirkung" &&
                                                                                    (iro.rating.is_positive ? "Positive " : "Negative ")}
                                                                                {iro.iro_type === "Auswirkung" && <br/>}
                                                                                {iro.iro_type}
                                                                            </td>
                                                                            <td>{iro.iro_type === "Auswirkung" ?
                                                                                    (iro.rating.is_reality ? "Tatsächlich" : "Potenziell") : "-"}</td>
                                                                            <td>{iro.rating.impact_extent ?? iro.rating.financial_impact}</td>
                                                                            <td>{iro.rating.impact_scope ?? "-"}</td>
                                                                            <td>{iro.rating.impact_severity ?? "-"}</td>
                                                                            <td>{iro.rating.impact_immutability ?? "-"}</td>
                                                                            <td>{iro.rating.financial_probability ?? iro.rating.impact_probability ?? "-"}</td>
                                                                            <td>{iro.rating.comment ?? "-"}</td>
                                                                        </tr>
                                                                ))}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                )}
                                            </div>
                                    );
                                })}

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