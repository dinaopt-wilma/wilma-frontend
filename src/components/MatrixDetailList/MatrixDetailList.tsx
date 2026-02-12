import React, {useEffect, useMemo, useState} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faChevronDown, faChevronUp, faSearch, faTimes} from "@fortawesome/free-solid-svg-icons";
import "./MatrixDetailList.css";
import {TopicType} from "@/types/topic";
import {TopicItem} from "@/types/topic_details";
import {IroTable} from "@/components/IROTable/IROTable";
import {sortTopicCodes} from "@/util/sort";

interface MatrixDetailListProps {
    data: TopicItem[];
    level: TopicType;
    onClose: () => void;
}

interface HierarchicalNode {
    fullTopic: TopicItem;
    children: Map<string, HierarchicalNode>;
}

export default function MatrixDetailList({data, level, onClose}: MatrixDetailListProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [materialityFilter, setMaterialityFilter] = useState<string[]>(["wesentlich", "nicht_wesentlich"]);
    const [subCategoryFilter, setSubCategoryFilter] = useState<string[]>([]);
    const [iroTypeFilter, setIroTypeFilter] = useState<string[]>(["Chance", "Risiko", "Auswirkung"]);
    const [typeFilter, setTypeFilter] = useState<TopicType[]>([]);
    const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set());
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
            if (!item.esrs_code) return;
            const match = item.esrs_code.match(/^([ESG]([A-Z-]*\d+)?)/);
            if (match) {
                const parent = match[1][0];
                if (!map[parent].includes(match[1])) map[parent].push(match[1]);
            }
        });
        Object.keys(map).forEach(k => map[k] = sortTopicCodes(map[k]));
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

    const hasVisibleContent = (node: HierarchicalNode): boolean => {
        if (node.children.size === 0) {
            return getFilteredIros(node.fullTopic).length > 0;
        }
        for (const child of node.children.values()) {
            if (hasVisibleContent(child)) return true;
        }
        return false;
    };

    const filteredData = useMemo(() => {
        return data.filter(item => {
            if (level !== TopicType.ESRS && !typeFilter.includes(item.type)) return false;

            if (subCategoryFilter.length < 1) return false;
            if (item.esrs_code) {
                const subCat = item.esrs_code.match(/^([ESG]([A-Z-]*\d+)?)/)?.[0];
                if (subCategoryFilter.length > 0 && (!subCat || !subCategoryFilter.includes(subCat))) return false;
            }

            const materialKey = item.is_material ? "wesentlich" : "nicht_wesentlich";
            if (!materialityFilter.includes(materialKey)) return false;

            if (searchQuery.trim()) {
                const query = searchQuery.toLowerCase();
                const codeMatch = item.esrs_code ? item.esrs_code.toLowerCase().includes(query) : false;
                return item.topic_name.toLowerCase().includes(query) || codeMatch;
            }
            return true;
        });
    }, [data, searchQuery, materialityFilter, subCategoryFilter, typeFilter, level]);

    const hierarchicalData = useMemo(() => {
        const topLevelMap = new Map<string, HierarchicalNode>();

        filteredData.forEach(item => {
            if (!item.full_topic) return;

            const ft = item.full_topic;
            const topicCode = item.esrs_code || ft.topic.code;
            const topicKey = topicCode.match(/^[ESG][A-Z-]*\d+/)?.[0] || topicCode;

            if (!topLevelMap.has(topicKey)) {
                topLevelMap.set(topicKey, {
                    fullTopic: {
                        ...item,
                        topic_name: ft.topic.name,
                        id: ft.topic.id
                    },
                    children: new Map()
                });
            }

            const topNode = topLevelMap.get(topicKey)!;

            if (ft.sub_topic) {
                const subKey = `${topicKey}-sub-${ft.sub_topic.id}`;

                if (!topNode.children.has(subKey)) {
                    topNode.children.set(subKey, {
                        fullTopic: {
                            ...item,
                            topic_name: ft.sub_topic.name,
                            id: ft.sub_topic.id
                        },
                        children: new Map()
                    });
                }

                const subNode = topNode.children.get(subKey)!;

                if (ft.sub_sub_topic) {
                    const subSubKey = `${subKey}-subsub-${ft.sub_sub_topic.id}`;

                    if (!subNode.children.has(subSubKey)) {
                        subNode.children.set(subSubKey, {
                            fullTopic: {
                                ...item,
                                topic_name: ft.sub_sub_topic.name,
                                id: ft.sub_sub_topic.id
                            },
                            children: new Map()
                        });
                    }
                }
            }
        });

        return topLevelMap;
    }, [filteredData]);

    const getFilteredIros = (item: TopicItem) => {
        return item.iros
                .filter(iro => iroTypeFilter.includes(iro.iro_type))
                .sort((a, b) => {
                    const typeOrder = ["Chance", "Risiko", "Auswirkung"];
                    const typeCompare = typeOrder.indexOf(a.iro_type) - typeOrder.indexOf(b.iro_type);
                    if (typeCompare !== 0) return typeCompare;
                    return a.iro_name.localeCompare(b.iro_name);
                });
    };

    const toggleNode = (nodeKey: string) => {
        setExpandedNodes(prev => {
            const next = new Set(prev);
            next.has(nodeKey) ? next.delete(nodeKey) : next.add(nodeKey);
            return next;
        });
    };

    const toggleMaterialityFilter = (mat: string) => {
        setMaterialityFilter(prev => prev.includes(mat) ? prev.filter(m => m !== mat) : [...prev, mat]);
    };

    const getTopicName = (fullTopic: TopicItem) => {
        return fullTopic.topic_name;
    };

    const isNodeMaterial = (node: HierarchicalNode): boolean => {
        if (node.fullTopic.is_material) return true;
        for (const child of node.children.values()) {
            if (isNodeMaterial(child)) return true;
        }
        return false;
    };

    const renderNode = (nodeKey: string, node: HierarchicalNode, depth: number) => {
        if (!hasVisibleContent(node)) return null;
        const isExpanded = expandedNodes.has(nodeKey);
        const hasChildren = node.children.size > 0;
        const topicName = getTopicName(node.fullTopic);
        const filteredIros = getFilteredIros(node.fullTopic);
        const isMaterial = depth === 0 ? isNodeMaterial(node) : node.fullTopic.is_material;

        return (
                <div key={nodeKey} className="topic-group">
                    <div className="topic-header" onClick={() => toggleNode(nodeKey)}>
                        <div className="topic-header-left">
                            <FontAwesomeIcon icon={isExpanded ? faChevronDown : faChevronUp}/>
                            <strong>
                                {depth === 0 && `${nodeKey} - `}
                                {topicName}
                            </strong>
                            {!hasChildren && (
                                    <span className="group-count">
                                        ({filteredIros.length} IRO{filteredIros.length !== 1 && "s"})
                                    </span>
                            )}
                        </div>

                        <div className="topic-header-right">
                            {!hasChildren && (
                                    <>
                                <span className="topic-score">
                                    Inside-Out: {node.fullTopic.inside_out.toFixed(2)}
                                </span>
                                        <span className="topic-score">
                                    Outside-In: {node.fullTopic.outside_in.toFixed(2)}
                                </span>
                                    </>
                            )}
                            <span className={`material-badge ${isMaterial ? "material" : "non-material"}`}>
                            {isMaterial ? "Wesentlich" : "Nicht wesentlich"}
                        </span>
                        </div>
                    </div>

                    {isExpanded && (
                            <div className="topic-content">
                                {hasChildren ? (
                                        sortTopicCodes(Array.from(node.children.keys())).map(childKey =>
                                                renderNode(childKey, node.children.get(childKey)!, depth + 1)
                                        )
                                ) : (
                                        <IroTable iros={filteredIros.map(iro => ({item: node.fullTopic, iro}))}/>
                                )}
                            </div>
                    )}
                </div>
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
                            <input type="text" placeholder="Thema oder Code suchen..." value={searchQuery}
                                   onChange={e => setSearchQuery(e.target.value)}/>
                        </div>
                        <div onClick={() => setShowFilters(!showFilters)} style={{cursor: 'pointer'}}>
                            <FontAwesomeIcon icon={showFilters ? faChevronDown : faChevronUp}/> Filter
                        </div>
                        {showFilters && (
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
                                                                            {parent === "E" && <><b>E</b>nvironment
                                                                                (<b>E</b>)</>}
                                                                    {parent === "S" && <><b>S</b>ocial (<b>S</b>)</>}
                                                                    {parent === "G" && <><b>G</b>overnance
                                                                        (<b>G</b>)</>}
                                                                        </span>
                                                            </div>
                                                            {openDropdowns.has(parent) && (
                                                                    <div className="filter-options filter-options-scrollable"
                                                                         style={{paddingLeft: 24}}>
                                                                        {children.map(sub => (
                                                                                <label key={sub}
                                                                                       className="filter-checkbox code-filter">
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
                                            {["Chance", "Risiko", "Auswirkung"].map((iro_type) => {
                                                return (
                                                        <label className="filter-checkbox" key={iro_type}>
                                                            <input type="checkbox"
                                                                   checked={iroTypeFilter.includes(iro_type)}
                                                                   onChange={() => toggleIroTypeFilter(iro_type)}/>
                                                            <span>{iro_type}</span>
                                                        </label>
                                                )
                                            })}
                                        </div>
                                    </div>
                                </div>
                        )}
                    </div>

                    <div className="modal-content">
                        {sortTopicCodes(Array.from(hierarchicalData.keys())).map(topKey =>
                                renderNode(topKey, hierarchicalData.get(topKey)!, 0)
                        )}

                        {hierarchicalData.size === 0 && (
                                <div className="no-results">
                                    Keine Ergebnisse gefunden
                                </div>
                        )}
                    </div>
                </div>
            </div>
    );
}