import React, { useState } from 'react';

export interface ChatMessage {
  role: 'user' | 'ai';
  content: string;
}

interface ResumeSectionChatProps {
  sectionType: string;
  sectionContent: string;
  onUpdate: (newContent: string, chatHistory: ChatMessage[]) => void;
  initialChatHistory?: ChatMessage[];
}

export const ResumeSectionChat: React.FC<ResumeSectionChatProps> = ({
  sectionType,
  sectionContent,
  onUpdate,
  initialChatHistory = [],
}) => {
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(initialChatHistory);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/refine-section', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sectionType,
          sectionContent,
          chatHistory,
          userMessage: input,
        }),
      });
      if (!res.ok) {
        throw new Error(
          res.status === 401
            ? 'Sign in to use the AI assistant.'
            : res.status === 429
              ? 'Too many AI requests. Please try again later.'
              : 'The AI request failed. Please try again.'
        );
      }
      const data = await res.json();
      setChatHistory(data.chatHistory);
      onUpdate(data.revisedContent, data.chatHistory);
      setInput('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The AI request failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border rounded p-4 bg-card shadow">
      <div className="mb-2 font-semibold">Refine this section</div>
      <div className="h-40 overflow-y-auto bg-muted p-2 mb-2 rounded">
        {chatHistory.length === 0 && <div className="text-muted-foreground">Start a conversation to refine this section.</div>}
        {chatHistory.map((msg, i) => (
          <div key={i} className={msg.role === 'user' ? 'text-right' : 'text-left'}>
            <span className={msg.role === 'user' ? 'bg-muted' : 'bg-accent/30'} style={{ borderRadius: 8, padding: 4, display: 'inline-block', margin: 2 }}>
              <b>{msg.role === 'user' ? 'You' : 'AI'}:</b> {msg.content}
            </span>
          </div>
        ))}
      </div>
      {error && <div className="mb-2 text-sm text-destructive">{error}</div>}
      <div className="flex gap-2">
        <input
          className="flex-1 border rounded px-2 py-1"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="E.g. Make this more concise"
          disabled={loading}
          onKeyDown={e => { if (e.key === 'Enter') sendMessage(); }}
        />
        <button
          className="bg-primary text-white px-4 py-1 rounded disabled:opacity-50"
          onClick={sendMessage}
          disabled={loading || !input.trim()}
        >
          Send
        </button>
      </div>
    </div>
  );
};
