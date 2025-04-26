import React, {useEffect, useState} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faPlus, faTrash} from "@fortawesome/free-solid-svg-icons";
import {deleteTopic, postTopic} from "@/api/topics";
import Dropdown from "react-dropdown";
import "./CustomTopics.css";
import {keycloak} from "@/auth/keycloak";

export interface CustomTopicsProps {
    topics: full_topic[];
    setTopics: (topics: full_topic[]) => void;
}


export const CustomTopics = ({topics, setTopics}: CustomTopicsProps) => {
    let [input, setInput] = useState('');
    let [area, setArea] = useState<string>("E");
    let [customTopics, setCustomTopics] = useState<full_topic[]>([]);
    let [taken, setTaken] = useState<string[]>([]);
    let [message, setMessage] = useState<string>("");

    useEffect(() => {
        setCustomTopics(topics.filter((topic) => topic.SubTopic === null))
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

    async function handleDelete(topic: full_topic,user_id: string) {
        await deleteTopic(topic.id,user_id);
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
            <div className={"flex flex-col m-8 w-full justify-start max-h-[100%] h-full overflow-y-auto overflow-x-hidden"}>
                <div className={"justify-start overflow-y-scroll overflow-x-hidden max-h-[100%]"}>
                    {
                        customTopics.map((topic: full_topic, index: number) => {
                            return (
                                    <div className={"ml-10 text-center"} key={index}>
                                        <a><b>{topic.Topic.code}</b>: {topic.Topic.name}</a>
                                        <button onClick={() => handleDelete(topic,keycloak.token ?? '')} className={"ml-10"}>
                                            <FontAwesomeIcon icon={faTrash}/>
                                        </button>
                                    </div>
                            );
                        })
                    }
                </div>
                <div className={"flex flex-row m-8 w-full justify-center"}>
                    <Dropdown
                            options={["E", "S", "G"]}
                            onChange={(e) => setArea(e.value)}
                            value={area}
                    />
                    <input
                            type={"text"}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className={"w-3/6"}
                    />
                    <button onClick={() => handleAdd()}>
                        <FontAwesomeIcon icon={faPlus}/>
                    </button>
                </div>
                <div className={"w-full text-center"}>
                    {message}
                </div>
            </div>
    )
}