import React, {useEffect, useState} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faPlus, faTrash} from "@fortawesome/free-solid-svg-icons";
import {deleteTopic, postTopic} from "@/api/topics";
import "./CustomTopics.css";
import {keycloak} from "@/auth/keycloak";
import {full_topic} from "@/types/topic";
import Dropdown from "@/components/Dropdown/Dropdown";
import {useApiCall} from "@/hooks/useApiCall";

export interface CustomTopicsProps {
    topics: full_topic[];
    setTopics: (topics: full_topic[]) => void;
}

export const CustomTopics = ({topics, setTopics}: CustomTopicsProps) => {
    const [input, setInput] = useState('');
    const [area, setArea] = useState<string>("E");
    const [customTopics, setCustomTopics] = useState<full_topic[]>([]);
    const [taken, setTaken] = useState<string[]>([]);
    const [message, setMessage] = useState<string>("");
    const call = useApiCall();
    const customTopicOrder = ["E", "S", "G"];

    const areaOptions = [
        {value: "E", label: "Environment (E)"},
        {value: "S", label: "Social (S)"},
        {value: "G", label: "Governance (G)"}
    ];

    useEffect(() => {
        setCustomTopics(sortCustomTopics(topics.filter((topic) =>
                /^[ESG]-ET\d+$/.test(topic.Topic.code)
        )));
        setTakenNames();
    }, [topics]);

    useEffect(() => {
        setTakenNames();
    }, [topics]);

    function setTakenNames() {
        let topicNames: string[] = [];

        topics.map((topic) => {
            topicNames.push(topic.Topic.name);

            if (topic.SubTopic !== null || topic.SubSubTopic !== null) {
                topicNames.push(topic.SubSubTopic !== null ? topic.SubSubTopic.name : topic.SubTopic.name);
            }
        });

        setTaken(topicNames);
    }

    function sortCustomTopics(topicList: full_topic[]) {
        return [...topicList].sort((a, b) => {
            const aOrder = customTopicOrder.indexOf(a.Topic.code.charAt(0));
            const bOrder = customTopicOrder.indexOf(b.Topic.code.charAt(0));

            if (aOrder !== bOrder) return aOrder - bOrder;

            return a.Topic.code.localeCompare(b.Topic.code, "de", {sensitivity: "base"});
        });
    }

    async function handleDelete(topic: full_topic, user_id: string) {
        const res = await call(() => deleteTopic(topic.id, user_id), 'Thema löschen');
        if (!res.ok) return;
        setTopics(topics.filter((item) => item.id !== topic.id));
        setCustomTopics(customTopics.filter((item) => item.id !== topic.id));
    }

    async function handleAdd() {
        if (input === "") return;

        if (taken.includes(input)) {
            setMessage("Thema bereits vorhanden.");
            setTimeout(() => {
                setMessage("");
            }, 3000);
            return;
        }

        const res = await call(() => postTopic({
            id: null,
            code: area,
            name: input
        }, keycloak.token ?? ''), 'Thema hinzufügen');
        if (!res.ok) return;

        const newTopic = res.data;
        setTopics([...topics, newTopic]);
        setCustomTopics(sortCustomTopics([...customTopics, newTopic]));
        setArea("E");
        setInput("");
    }

    return (
            <div className="custom-topic-wrapper">
                <div className="custom-topic-list">
                    {
                        customTopics.map((topic: full_topic, index: number) => {
                            return (
                                    <div className="custom-topic-item" key={index}>
                                        <a><b>{topic.Topic.code}</b>: {topic.Topic.name}</a>
                                        <div className={"flex-spacer"}/>
                                        <button onClick={() => handleDelete(topic, keycloak.token ?? '')}
                                                className="custom-topic-delete-btn">
                                            <FontAwesomeIcon icon={faTrash}/>
                                        </button>
                                    </div>
                            );
                        })
                    }
                </div>
                <div className="custom-topic-controls">
                    <Dropdown
                            options={areaOptions}
                            onChange={(option: any) => setArea(option.value)}
                            value={area}
                    />
                    <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                            className="custom-topic-input"
                    />
                    <button onClick={() => handleAdd()}>
                        <FontAwesomeIcon icon={faPlus}/>
                    </button>
                </div>
                <div className="custom-topic-message">
                    {message}
                </div>
            </div>
    )
}