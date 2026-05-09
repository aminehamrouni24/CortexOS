'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { DashboardHeader } from '@/components/DashboardHeader';
import { Card } from '@/components/Card';
import { MessageCircle, Send, Paperclip } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function WorkspacePage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [selectedAgent, setSelectedAgent] = useState('cto');

  const agents = [
    { id: 'cto', name: 'AI CTO', role: 'Technology Strategy' },
    { id: 'hr', name: 'AI HR', role: 'People Management' },
    { id: 'sales', name: 'AI Sales', role: 'Business Development' },
    { id: 'support', name: 'AI Support', role: 'Customer Success' },
  ];

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Math.random().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: Math.random().toString(),
        role: 'assistant',
        content:
          'This is a placeholder response. Connect to the AI Orchestrator service for real responses.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="flex h-screen">
        {/* Sidebar with agents */}
        <aside className="w-64 border-r border-border bg-card overflow-y-auto">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold">AI Agents</h3>
          </div>

          <div className="p-3 space-y-2">
            {agents.map((agent) => (
              <motion.button
                key={agent.id}
                onClick={() => setSelectedAgent(agent.id)}
                whileHover={{ x: 4 }}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                  selectedAgent === agent.id
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-muted'
                }`}
              >
                <div className="font-medium">{agent.name}</div>
                <div className="text-xs text-muted-foreground">{agent.role}</div>
              </motion.button>
            ))}
          </div>
        </aside>

        {/* Chat area */}
        <div className="flex-1 flex flex-col">
          {/* Chat header */}
          <div className="border-b border-border bg-card px-6 py-4">
            <div>
              <h2 className="font-semibold">{agents.find((a) => a.id === selectedAgent)?.name}</h2>
              <p className="text-xs text-muted-foreground">
                {agents.find((a) => a.id === selectedAgent)?.role}
              </p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-center h-full"
              >
                <div className="text-center">
                  <MessageCircle size={48} className="mx-auto text-muted-foreground mb-4" />
                  <h3 className="font-semibold mb-2">Start a conversation</h3>
                  <p className="text-muted-foreground">
                    Ask the {selectedAgent.toUpperCase()} agent anything
                  </p>
                </div>
              </motion.div>
            ) : (
              messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-md px-4 py-3 rounded-lg ${
                      message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                    }`}
                  >
                    <p>{message.content}</p>
                    <span className="text-xs opacity-50 mt-2 block">
                      {message.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          {/* Input area */}
          <div className="border-t border-border bg-card p-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') handleSendMessage();
                }}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="p-2 rounded-lg border border-border hover:bg-muted">
                <Paperclip size={20} />
              </button>
              <button
                onClick={handleSendMessage}
                className="p-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
