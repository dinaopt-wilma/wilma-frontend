import React, {useEffect, useState} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faPlus, faTrash} from "@fortawesome/free-solid-svg-icons";
import {deleteTopic, postTopic} from "@/api/topics";
import Dropdown from "react-dropdown";
import "./CustomTopics.css";
import {keycloak} from "@/auth/keycloak";
import {full_topic} from "@/types/topic";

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

    const areaOptions = [
        {value: "E", label: "Environment (E)"},
        {value: "S", label: "Social (S)"},
        {value: "G", label: "Governance (G)"}
    ];

    useEffect(() => {
        setCustomTopics(topics.filter((topic) =>
                topic.Topic.code === "E" || topic.Topic.code === "S" || topic.Topic.code === "G"
        ));
        setTakenNames();
    }, []);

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

    async function handleDelete(topic: full_topic, user_id: string) {
        await deleteTopic(topic.id, user_id);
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

        let newTopic = await postTopic({
            id: null,
            code: area,
            name: input
        }, keycloak.token ?? '');
        setTopics([...topics, newTopic]);
        setCustomTopics([...customTopics, newTopic]);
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
                            onChange={(e) => setArea(e.value)}
                            value={areaOptions.find(opt => opt.value === area)}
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