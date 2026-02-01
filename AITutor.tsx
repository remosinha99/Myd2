import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { chatWithAI } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';
import { ChatMessage } from '../types';

interface AITutorProps {
  messages: ChatMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
}

export const AITutor: React.FC<AITutorProps> = ({ messages, setMessages }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [input]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: userText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    
    // Reset height
    if (textareaRef.current) textareaRef.current.style.height = 'auto';

    try {
      const responseText = await chatWithAI(userText);
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        text: responseText,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      // Error handling is internal to service, but safe fallback
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickPrompts = [
    "Translate 'I love you'",
    "Numbers 1-10",
    "Bishnupriya culture",
    "Basic grammar"
  ];

  const handlePromptClick = (text: string) => {
    setInput(text);
    // Optional: Auto-send or just fill input. Let's fill input to let user confirm.
    if (textareaRef.current) textareaRef.current.focus();
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] md:h-[650px] max-w-3xl mx-auto relative">
      
      {/* Header Area (only show if no messages or just welcome) */}
      {messages.length <= 1 && (
        <div className="flex-none pt-10 pb-6 text-center space-y-3 px-4">
          <div className="w-16 h-16 bg-gradient-to-tr from-sky-400 to-blue-600 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-sky-500/20 mb-4">
             <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-heading font-bold text-white tracking-tight">
            How can I help you?
          </h2>
          <p className="text-gray-400 text-sm max-w-sm mx-auto">
            I'm your personal AI tutor for Bishnupriya Manipuri.
          </p>
        </div>
      )}

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-6 scrollbar-hide">
        <AnimatePresence initial={false}>
          {messages.map((msg, idx) => (
             // Skip rendering the very first welcome message if user has started chatting to keep it clean
             // (Optional: keep it if you prefer. I'll keep it but style it subtly)
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex max-w-[85%] md:max-w-[75%] gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${
                  msg.role === 'ai' 
                    ? 'bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-md' 
                    : 'bg-white/10 text-gray-300'
                }`}>
                  {msg.role === 'ai' ? <Sparkles className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>

                {/* Bubble */}
                <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`px-5 py-3.5 text-[15px] leading-relaxed shadow-sm ${
                        msg.role === 'user'
                        ? 'bg-sky-500 text-white rounded-2xl rounded-tr-sm'
                        : 'bg-white/5 border border-white/5 text-gray-100 rounded-2xl rounded-tl-sm backdrop-blur-sm'
                    }`}>
                        <ReactMarkdown 
                            components={{
                                p: ({node, ...props}) => <p className="mb-1 last:mb-0" {...props} />,
                                strong: ({node, ...props}) => <span className="font-bold text-sky-200" {...props} />
                            }}
                        >
                            {msg.text}
                        </ReactMarkdown>
                    </div>
                    {/* Timestamp (Optional/Subtle) */}
                    {/* <span className="text-[10px] text-gray-600 mt-1 px-1">
                        {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </span> */}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {/* Loading Indicator */}
        {isLoading && (
            <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="flex justify-start w-full"
            >
                <div className="flex gap-3 max-w-[75%]">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center flex-shrink-0 mt-1">
                        <Sparkles className="w-4 h-4" />
                    </div>
                    <div className="bg-white/5 border border-white/5 px-4 py-4 rounded-2xl rounded-tl-sm flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                        <div className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                        <div className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                    </div>
                </div>
            </motion.div>
        )}
        <div ref={messagesEndRef} className="h-4" />
      </div>

      {/* Input Area */}
      <div className="flex-none p-4 pt-2">
         {/* Quick Prompts (Floating above input if empty chat or just starting) */}
         {messages.length < 4 && !isLoading && (
            <div className="flex gap-2 mb-3 overflow-x-auto no-scrollbar pb-1 justify-center md:justify-start">
                {quickPrompts.map((prompt, i) => (
                    <button 
                        key={i}
                        onClick={() => handlePromptClick(prompt)}
                        className="whitespace-nowrap px-4 py-2 bg-dark-lighter/80 hover:bg-white/10 border border-white/10 hover:border-sky-500/30 rounded-full text-xs text-gray-300 transition-all active:scale-95"
                    >
                        {prompt}
                    </button>
                ))}
            </div>
         )}

         <div className="relative max-w-3xl mx-auto bg-dark-lighter/90 border border-white/10 focus-within:border-sky-500/50 rounded-[24px] shadow-2xl transition-all duration-300">
            <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Message BPMD AI..."
                rows={1}
                className="w-full bg-transparent text-white px-5 py-3.5 pr-12 rounded-[24px] outline-none placeholder-gray-500 resize-none max-h-32 scrollbar-thin scrollbar-thumb-gray-600"
                style={{ minHeight: '52px' }}
                disabled={isLoading}
            />
            <button 
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className={`absolute right-2 bottom-2 p-2 rounded-full transition-all duration-200 ${
                    input.trim() && !isLoading
                        ? 'bg-sky-500 text-white hover:bg-sky-400 shadow-lg shadow-sky-500/20' 
                        : 'bg-white/5 text-gray-500 cursor-not-allowed'
                }`}
            >
                <Send className="w-5 h-5" />
            </button>
         </div>
         <p className="text-center text-[10px] text-gray-600 mt-3">
            AI can make mistakes. Please verify important info.
         </p>
      </div>
    </div>
  );
};