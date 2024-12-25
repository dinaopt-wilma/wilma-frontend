'use client'

import React, {useState} from 'react';
import Draggable from 'react-draggable';
import {ResizableBox} from 'react-resizable';
import 'react-resizable/css/styles.css';
import './LexChat.css';
import {get_definition, query_word} from "@/api/definitions";
import Link from "next/link";

const LexChat = () => {
    const [chatHistory, setChatHistory] = useState([]);
    const [input, setInput] = useState('');
    let [suggestions, setSuggestions] = useState([]);
    let [showSuggestions, setShowSuggestions] = useState(true);

    async function getDefinition(word) {
        let definition = await get_definition(word, "udb");
        if (definition.error !== "" && definition.error !== undefined) {
            definition = await get_definition(word, "wiktionary");
        }

        if (definition.error !== "" && definition.error !== undefined) {
            return definition.error;
        }

        return <div>
            {definition.payload.definition}
            <br/> <br/>
            <Link href={definition.payload.source}>
                Quelle: {definition.payload.source}
            </Link>
        </div>;
    }

    async function fetchSuggestions(query) {
        return await query_word(query, "udb");
    }

    const handleSend = async () => {
        if (input.trim()) {
            const userMessage = {sender: 'user', message: input};
            setChatHistory((prev) => [...prev, userMessage]);
            setInput('');

            const response = await getDefinition(input);
            if (response) {
                const botMessage = {sender: 'bot', message: response};
                setChatHistory((prev) => [...prev, botMessage]);
            }
        }
    };

    const handleInputChange = async (e) => {
        setInput(e.target.value);

        let newSuggestions = await fetchSuggestions(e.target.value);
        newSuggestions = newSuggestions.payload.searchResults.slice(0, 10);
        setSuggestions(newSuggestions);
        setShowSuggestions(true);
    };

    const handleSuggestionClick = (suggestion) => {
        setInput(suggestion);
        setShowSuggestions(false);
    };

    return (
        <Draggable>
            <div className="lexchat-container">
                <ResizableBox
                    width={400}
                    height={500}
                    minConstraints={[300, 300]}
                    maxConstraints={[600, 600]}
                    axis="both"
                >
                    <div className="lexchat-content">
                        {/* Chat Header */}
                        <div className="lexchat-header">Wortsuche</div>

                        {/* Chat History */}
                        <div className="lexchat-history">
                            {chatHistory.map((entry, index) => (
                                <div
                                    key={index}
                                    className={`lexchat-message ${entry.sender}`}
                                >
                                    <div className="lexchat-bubble">{entry.message}</div>
                                </div>
                            ))}
                        </div>

                        {/* Input Area */}
                        <div className="lexchat-input-container">
                            <div className="lexchat-input-wrapper">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={handleInputChange}
                                    placeholder="Type a message..."
                                    className="lexchat-input"
                                />
                                {suggestions.length > 0 && showSuggestions && (
                                    <div className="lexchat-suggestions">
                                        {suggestions.map((suggestion, index) => (
                                            <div
                                                key={index}
                                                onClick={() => handleSuggestionClick(suggestion)}
                                                className="lexchat-suggestion"
                                            >
                                                {suggestion}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <button
                                onClick={handleSend}
                                className="lexchat-send-button"
                            >
                                Send
                            </button>
                        </div>
                    </div>
                </ResizableBox>
            </div>
        </Draggable>
    );
};

export default LexChat;
