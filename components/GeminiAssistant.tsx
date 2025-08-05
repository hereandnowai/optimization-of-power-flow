import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage } from '../types';
import { getChatResponse } from '../services/geminiService';
import { BRAND_INFO, NavIcons } from '../constants';
import Card from './Card';

interface GeminiAssistantProps {
    initialMessage: string;
}

const GeminiAssistant: React.FC<GeminiAssistantProps> = ({ initialMessage }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (initialMessage) {
            setMessages([{ sender: 'ai', text: initialMessage }]);
        }
    }, [initialMessage]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (input.trim() === '' || isLoading) return;

        const userMessage: ChatMessage = { sender: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        const history = messages.map(msg => ({
            role: msg.sender === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }]
        }));

        const aiResponseText = await getChatResponse(history, input);
        const aiMessage: ChatMessage = { sender: 'ai', text: aiResponseText };
        setMessages(prev => [...prev, aiMessage]);
        setIsLoading(false);
    };

    return (
        <Card title="Caramel AI Assistant" icon={<NavIcons.Bolt />} className="flex flex-col h-full">
            <div className="flex-grow overflow-y-auto pr-2 space-y-4 h-[300px] md:h-auto">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                        {msg.sender === 'ai' && (
                            <img src={BRAND_INFO.chatbot.avatar} alt="AI Avatar" className="h-8 w-8 rounded-full" />
                        )}
                        <div className={`max-w-xs md:max-w-md p-3 rounded-xl ${msg.sender === 'user' ? 'bg-primary text-secondary font-semibold' : 'bg-secondary'}`}>
                           <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                        </div>
                    </div>
                ))}
                 {isLoading && (
                    <div className="flex items-start gap-3">
                         <img src={BRAND_INFO.chatbot.avatar} alt="AI Avatar" className="h-8 w-8 rounded-full" />
                         <div className="max-w-xs md:max-w-md p-3 rounded-xl bg-secondary">
                             <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                                <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-75"></div>
                                <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-150"></div>
                             </div>
                         </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <div className="mt-4 flex items-center gap-2 border-t border-secondary pt-4">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask about the grid..."
                    className="flex-grow bg-secondary rounded-full py-2 px-4 text-gray-200 focus:ring-2 focus:ring-primary focus:outline-none"
                    disabled={isLoading}
                />
                <button
                    onClick={handleSend}
                    disabled={isLoading || !input.trim()}
                    className="bg-primary text-secondary rounded-full p-2 hover:bg-yellow-300 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors"
                >
                    <NavIcons.Send />
                </button>
            </div>
        </Card>
    );
};

export default GeminiAssistant;