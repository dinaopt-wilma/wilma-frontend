'use client';

import React, {ChangeEvent, KeyboardEvent, useEffect, useRef, useState} from 'react';
// @ts-ignore
import {ResizableBox} from 'react-resizable';
import 'react-resizable/css/styles.css';
import './LexChat.css';
import {get_definition, query_word} from '@/api/definitions';
import Link from 'next/link';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faClose} from '@fortawesome/free-solid-svg-icons';
import {LexResponse} from "@/services/lexserv-client";

type ChatEntry = {
    sender: 'user' | 'bot';
    message: string | React.ReactElement<any>;
};

type LexChatProps = {
    enabled: boolean;
    setShowLex: (show: boolean) => void;
};

const LexChat: React.FC<LexChatProps> = ({enabled, setShowLex}) => {
    const [chatHistory, setChatHistory] = useState<ChatEntry[]>([]);
    const [input, setInput] = useState('');
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(true);
    const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1);
    const [dimensions, setDimensions] = useState({width: 400, height: 500});
    const [position, setPosition] = useState({x: 100, y: 100});
    const [isDragging, setIsDragging] = useState(false);
    const [dragOffset, setDragOffset] = useState({x: 0, y: 0});
    const containerRef = useRef<HTMLDivElement>(null);

    async function getDefinition(word: string): Promise<string | React.ReactElement<any>> {
        let definition: LexResponse = {
            type: "",
            apiName: "",
            correlationId: ""
        }
        await get_definition(word, 'custom')
                .then((r) => definition = r)
                .catch((err) => {
                    return definition.error = err.message;
                });

        if (definition.error !== '' && definition.error !== undefined) {
            await get_definition(word, 'udb')
                    .then((r) => definition = r)
                    .catch((err) => {
                        return definition.error = err.message;
                    });

            if (definition.error !== '' && definition.error !== undefined) {
                await get_definition(word, 'wiktionary')
                        .then((r) => definition = r)
                        .catch((err) => {
                            return definition.error = err.message;
                        });
            }
        }

        if (definition.error !== '' && definition.error !== undefined) {
            return 'Es konnte keine Definition gefunden werden oder es ist ein Fehler aufgetreten.';
        }

        if (definition.payload === undefined) return 'error';
        return (
                <div>
                    {definition.payload.definition}
                    <br/>
                    <br/>
                    <Link href={definition.payload.source!}>
                        Quelle: {definition.payload.source}
                    </Link>
                </div>
        );
    }

    async function fetchSuggestions(query: string): Promise<string[]> {
        const result = await query_word(query, 'udb');
        return result?.payload?.searchResults?.slice(0, 10) ?? [];
    }

    const handleSend = async () => {
        if (input.trim()) {
            const userMessage: ChatEntry = {sender: 'user', message: input};
            setChatHistory(prev => [...prev, userMessage]);
            setInput('');
            setShowSuggestions(false);
            setSelectedSuggestionIndex(-1);

            const response = await getDefinition(input);
            if (response) {
                const botMessage: ChatEntry = {sender: 'bot', message: response};
                setChatHistory(prev => [...prev, botMessage]);
            }
        }
    };

    const handleInputChange = async (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setInput(value);
        setSelectedSuggestionIndex(-1);

        const newSuggestions = await fetchSuggestions(value);
        setSuggestions(newSuggestions);
        setShowSuggestions(true);
    };

    const handleSuggestionClick = (suggestion: string) => {
        setInput(suggestion);
        setShowSuggestions(false);
        setSelectedSuggestionIndex(-1);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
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

    const handleMouseDown = (e: React.MouseEvent) => {
        if ((e.target as HTMLElement).closest('.lexchat-header')) {
            setIsDragging(true);
            setDragOffset({
                x: e.clientX - position.x,
                y: e.clientY - position.y
            });
        }
    };

    const handleMouseMove = (e: MouseEvent) => {
        if (isDragging) {
            setPosition({
                x: e.clientX - dragOffset.x,
                y: e.clientY - dragOffset.y
            });
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    useEffect(() => {
        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
            return () => {
                window.removeEventListener('mousemove', handleMouseMove);
                window.removeEventListener('mouseup', handleMouseUp);
            };
        }
    }, [isDragging, dragOffset]);

    useEffect(() => {
        if (selectedSuggestionIndex >= 0 && suggestions[selectedSuggestionIndex]) {
            setInput(suggestions[selectedSuggestionIndex]);
        }
    }, [selectedSuggestionIndex]);

    if (!enabled) return null;

    return (
            <div
                    ref={containerRef}
                    style={{
                        position: 'fixed',
                        left: `${position.x}px`,
                        top: `${position.y}px`,
                        zIndex: 1000
                    }}
                    onMouseDown={handleMouseDown}
            >
                <ResizableBox
                        width={dimensions.width}
                        height={dimensions.height}
                        minConstraints={[300, 300]}
                        maxConstraints={[600, 600]}
                        axis="both"
                        resizeHandles={['se']}
                        onResize={(e: any, {size}: any) => {
                            setDimensions({width: size.width, height: size.height});
                        }}
                        className="lexchat-container"
                >
                    <div className="lexchat-container">
                        <div className="lexchat-content">
                            <div className="lexchat-header">
                                <div className="text-center m-auto">
                                    Wortsuche
                                </div>
                                <div className="grow"/>
                                <button onClick={() => setShowLex(false)}>
                                    <FontAwesomeIcon icon={faClose}/>
                                </button>
                            </div>

                            <div className="lexchat-history">
                                {
                                    chatHistory.map((entry, index) => (
                                            <div
                                                    key={index}
                                                    className={`lexchat-message ${entry.sender}`}
                                            >
                                                <div className="lexchat-bubble">{entry.message}</div>
                                            </div>
                                    ))
                                }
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
                                <button onClick={handleSend} className="lexchat-send-button">
                                    Senden
                                </button>
                            </div>
                        </div>
                    </div>
                </ResizableBox>
            </div>
    );
};

export default LexChat;