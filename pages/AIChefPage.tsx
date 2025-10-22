
import React, { useState, useRef, useEffect } from 'react';
import { streamChat } from '../services/geminiService';
import { ChatMessage, GroundingSource } from '../types';
import { SparklesIcon, PaperClipIcon, ArrowRightIcon, XIcon, CubeIcon } from '../components/Icons';
import LoadingSpinner from '../components/common/LoadingSpinner';

const AIChefPage: React.FC = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        { role: 'model', text: 'Hello! I am your AI Chef. Ask me anything about cooking, or show me a picture of your ingredients!' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [image, setImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const [useThinking, setUseThinking] = useState(false);
    const [useGrounding, setUseGrounding] = useState(false);
    
    const fileInputRef = useRef<HTMLInputElement>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const removeImage = () => {
        setImage(null);
        setImagePreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if ((!input.trim() && !image) || isLoading) return;

        const userMessage: ChatMessage = { role: 'user', text: input, image: imagePreview || undefined };
        setMessages(prev => [...prev, userMessage]);
        
        setIsLoading(true);
        const modelMessage: ChatMessage = { role: 'model', text: '', isLoading: true };
        setMessages(prev => [...prev, modelMessage]);

        const currentInput = input;
        const currentImage = image;
        setInput('');
        removeImage();

        try {
            const { stream, response } = await streamChat(currentInput, useThinking, useGrounding, currentImage || undefined);
            
            if (response) {
                const sources: GroundingSource[] = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
                    uri: chunk.web?.uri || '',
                    title: chunk.web?.title || '',
                })).filter((s: GroundingSource) => s.uri) || [];
                setMessages(prev => prev.map(msg => msg.isLoading ? { ...msg, text: response.text, sources: sources.length ? sources : undefined, isLoading: false } : msg));
            } else if (stream) {
                let fullText = '';
                for await (const chunk of stream) {
                    fullText += chunk.text;
                    setMessages(prev => prev.map(msg => msg.isLoading ? { ...msg, text: fullText } : msg));
                }
                 const finalResponse = await stream.res;
                 const sources: GroundingSource[] = finalResponse?.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
                    uri: chunk.web?.uri || '',
                    title: chunk.web?.title || '',
                })).filter((s: GroundingSource) => s.uri) || [];
                setMessages(prev => prev.map(msg => msg.isLoading ? { ...msg, sources: sources.length ? sources : undefined, isLoading: false } : msg));
            }

        } catch (error) {
            console.error(error);
            setMessages(prev => prev.map(msg => msg.isLoading ? { ...msg, text: "Sorry, I couldn't process that request. Please try again.", isLoading: false } : msg));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full max-h-[calc(100vh-8rem)] md:max-h-[calc(100vh-4rem)] bg-white rounded-2xl shadow-lg animate-fadeIn">
            <div className="p-4 border-b flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
                <h1 className="text-xl font-bold text-brand-text flex items-center">
                    <SparklesIcon className="h-6 w-6 mr-2 text-brand-orange" />
                    AI Chef Assistant
                </h1>
                <div className="flex items-center gap-2 md:gap-4">
                    <label className="flex items-center cursor-pointer">
                        <input type="checkbox" checked={useGrounding} onChange={e => setUseGrounding(e.target.checked)} className="h-4 w-4 rounded text-brand-green focus:ring-brand-green/50" />
                        <span className="ml-2 text-sm font-medium">Use Google Search</span>
                    </label>
                    <label className="flex items-center cursor-pointer">
                        <input type="checkbox" checked={useThinking} onChange={e => setUseThinking(e.target.checked)} className="h-4 w-4 rounded text-brand-green focus:ring-brand-green/50" />
                        <span className="ml-2 text-sm font-medium">Complex Query</span>
                    </label>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-100">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.role === 'model' && <div className="w-8 h-8 rounded-full bg-brand-green flex items-center justify-center flex-shrink-0"><SparklesIcon className="w-5 h-5 text-white" /></div>}
                        <div className={`max-w-lg rounded-2xl p-3 shadow-sm ${msg.role === 'user' ? 'bg-brand-orange text-white rounded-br-none' : 'bg-white text-brand-text rounded-bl-none'}`}>
                            {msg.isLoading && <div className="flex items-center gap-2"><div className="animate-spin rounded-full h-5 w-5 border-b-2 border-brand-green"></div>Thinking...</div>}
                            {msg.image && <img src={msg.image} alt="User upload" className="rounded-lg mb-2 max-h-48" />}
                            <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br />') }}></div>
                             {msg.sources && msg.sources.length > 0 && (
                                <div className="mt-3">
                                    <h4 className="font-bold text-xs mb-1">Sources:</h4>
                                    <div className="flex flex-col gap-1">
                                        {msg.sources.map((source, i) => (
                                            <a key={i} href={source.uri} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-500 hover:underline truncate">
                                                {source.title || source.uri}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t bg-white">
                {imagePreview && (
                    <div className="relative inline-block mb-2">
                        <img src={imagePreview} alt="Preview" className="h-20 w-20 rounded-lg object-cover" />
                        <button onClick={removeImage} className="absolute -top-2 -right-2 bg-gray-700 text-white rounded-full p-0.5"><XIcon className="w-4 h-4" /></button>
                    </div>
                )}
                <form onSubmit={handleSubmit} className="flex items-center gap-2">
                    <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageChange} className="hidden" />
                    <button type="button" onClick={() => fileInputRef.current?.click()} className="p-2 text-gray-500 hover:text-brand-green transition-colors"><PaperClipIcon className="w-6 h-6" /></button>
                    <input
                      type="text"
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      placeholder="Ask the AI Chef..."
                      className="w-full bg-gray-100 border border-gray-200 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-brand-green/50"
                    />
                    <button type="submit" disabled={isLoading} className="bg-brand-green text-white font-semibold p-2 rounded-lg shadow-sm hover:bg-brand-green/90 transition-colors disabled:opacity-50">
                        <ArrowRightIcon className="h-6 w-6" />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AIChefPage;
