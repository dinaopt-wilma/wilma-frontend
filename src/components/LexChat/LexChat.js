'use client'

import React, {useEffect, useState} from 'react';
import Draggable from 'react-draggable';
import {ResizableBox} from 'react-resizable';
import 'react-resizable/css/styles.css';
import './LexChat.css';
import {get_definition, query_word} from "@/api/definitions";
import Link from "next/link";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faClose} from "@fortawesome/free-solid-svg-icons";

const LexChat = ({enabled, setShowLex}) => {
    const [chatHistory, setChatHistory] = useState([]);
    const [input, setInput] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(true);
    const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1);
    const [dimensions, setDimensions] = useState({width: 400, height: 500});

    async function getDefinition(word) {
        let definition = await get_definition(word, "custom");

        if (definition.error !== "" && definition.error !== undefined) {
            definition = await get_definition(word, "udb");

            if (definition.error !== "" && definition.error !== undefined) {
                definition = await get_definition(word, "wiktionary");
            }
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
            setShowSuggestions(false);
            setSelectedSuggestionIndex(-1);

            const response = await getDefinition(input);
            if (response) {
                const botMessage = {sender: 'bot', message: response};
                setChatHistory((prev) => [...prev, botMessage]);
            }
        }
    };

    const handleInputChange = async (e) => {
        setInput(e.target.value);
        setSelectedSuggestionIndex(-1);

        let newSuggestions = await fetchSuggestions(e.target.value);
        if (newSuggestions.payload.searchResults === undefined) {
            setSuggestions([]);
            return
        }

        newSuggestions = newSuggestions.payload.searchResults.slice(0, 10);
        setSuggestions(newSuggestions);
        setShowSuggestions(true);
    };

    const handleSuggestionClick = (suggestion) => {
        setInput(suggestion);
        setShowSuggestions(false);
        setSelectedSuggestionIndex(-1);
    };

    const handleKeyDown = (e) => {
        if (showSuggestions && suggestions.length > 0) {
            switch (e.key) {
                case 'ArrowDown':
                    e.preventDefault();
                    setSelectedSuggestionIndex(prev =>
                        prev < suggestions.length - 1 ? prev + 1 : 0
                    );
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    setSelectedSuggestionIndex(prev =>
                        prev > 0 ? prev - 1 : suggestions.length - 1
                    );
                    break;
                case 'Enter':
                    e.preventDefault();
                    if (selectedSuggestionIndex >= 0) {
                        handleSuggestionClick(suggestions[selectedSuggestionIndex]);
                    } else {
                        handleSend();
                    }
                    break;
                case 'Escape':
                    setShowSuggestions(false);
                    setSelectedSuggestionIndex(-1);
                    break;
            }
        } else if (e.key === 'Enter') {
            e.preventDefault();
            handleSend();
        }
    };

    // Update input when navigating through suggestions
    useEffect(() => {
        if (selectedSuggestionIndex >= 0 && suggestions[selectedSuggestionIndex]) {
            setInput(suggestions[selectedSuggestionIndex]);
        }
    }, [selectedSuggestionIndex]);

    if (!enabled)
        return null;
    else
        return (
            <Draggable handle=".lexchat-header">
                <ResizableBox
                    width={dimensions.width}
                    height={dimensions.height}
                    minConstraints={[300, 300]}
                    maxConstraints={[600, 600]}
                    axis="both"
                    resizeHandles={['se']}
                    onResize={(e, {size}) => {
                        setDimensions({width: size.width, height: size.height});
                    }}
                    className="lexchat-container"
                >
                    <div className="lexchat-container">
                        <div className="lexchat-content">
                            <div className="lexchat-header">
                                <div className={"text-center m-auto"}>
                                    Wortsuche
                                </div>
                                <div className={"grow"}/>
                                <button onClick={() => setShowLex(false)}>
                                    <FontAwesomeIcon icon={faClose}/>
                                </button>
                            </div>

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

                            <div className="lexchat-input-container">
                                <div className="lexchat-input-wrapper">
                                    <input
                                        type="text"
                                        value={input}
                                        onChange={handleInputChange}
                                        onKeyDown={handleKeyDown}
                                        placeholder="Suche nach Wort..."
                                        className="lexchat-input"
                                    />
                                    {suggestions.length > 0 && showSuggestions && (
                                        <div className="lexchat-suggestions">
                                            {suggestions.map((suggestion, index) => (
                                                <div
                                                    key={index}
                                                    onClick={() => handleSuggestionClick(suggestion)}
                                                    className={`lexchat-suggestion ${
                                                        index === selectedSuggestionIndex ? 'selected' : ''
                                                    }`}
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
                                    Senden
                                </button>
                            </div>
                        </div>
                    </div>
                </ResizableBox>
            </Draggable>
        )

};

export default LexChat;