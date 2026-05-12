'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, SkipForward, PhoneOff, Send, Shield, Eye, Zap } from 'lucide-react';
import { useB94Store } from '@/components/b94-store';

const randomUsernames = [
  'ShadowWolf_42',
  'NeonDrifter',
  'CosmicPanda',
  'PixelNinja',
  'CrystalFox_99',
  'ThunderByte',
  'MoonRider_7',
  'GhostEcho',
];

const randomMessages = [
  "Hey! What's up? 😄",
  "Where are you from?",
  "This is pretty cool!",
  "Anyone there?",
  "Hello stranger!",
  "Nice to meet you!",
  "What music are you into?",
  "Random chats are fun 😂",
];

export function AnonymousChatScreen() {
  const { anonymousState, setAnonymousState } = useB94Store();
  const [partner, setPartner] = useState('');
  const [messages, setMessages] = useState<Array<{ text: string; isMine: boolean; time: string }>>([]);
  const [inputText, setInputText] = useState('');
  const [timer, setTimer] = useState(0);
  const [revealPartner, setRevealPartner] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (anonymousState === 'connected') {
      const interval = setInterval(() => setTimer((t) => t + 1), 1000);
      return () => clearInterval(interval);
    }
  }, [anonymousState]);

  useEffect(() => {
    if (anonymousState === 'connected') {
      const timeout = setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { text: randomMessages[Math.floor(Math.random() * randomMessages.length)], isMine: false, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
        ]);
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [anonymousState]);

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const connect = () => {
    setPartner(randomUsernames[Math.floor(Math.random() * randomUsernames.length)]);
    setMessages([]);
    setTimer(0);
    setRevealPartner(false);
    setAnonymousState('searching');

    setTimeout(() => {
      setAnonymousState('connected');
    }, 2000);
  };

  const disconnect = () => {
    setAnonymousState('idle');
    setMessages([]);
    setPartner('');
    setTimer(0);
  };

  const nextPartner = () => {
    disconnect();
    setTimeout(connect, 100);
  };

  const sendMessage = () => {
    if (!inputText.trim()) return;
    setMessages((prev) => [
      ...prev,
      { text: inputText.trim(), isMine: true, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
    ]);
    setInputText('');
  };

  return (
    <div className="flex flex-col h-screen max-h-screen bg-black">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06] bg-black/80 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center border border-white/[0.06]">
            {anonymousState === 'idle' ? (
              <Eye className="w-5 h-5 text-gray-400" />
            ) : anonymousState === 'searching' ? (
              <div className="w-5 h-5 border-2 border-[#1d9bf0] border-t-transparent rounded-full animate-spin" />
            ) : (
              <span className="text-gray-400 text-sm">?</span>
            )}
          </div>
          <div>
            <h1 className="font-bold text-[15px] text-gray-200">Anonymous Chat</h1>
            <p className="text-[12px] text-gray-500">
              {anonymousState === 'idle' && 'End-to-end encrypted'}
              {anonymousState === 'searching' && 'Finding someone...'}
              {anonymousState === 'connected' && (
                <span className="text-green-500">Connected • {formatTimer(timer)}</span>
              )}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {anonymousState === 'connected' && (
            <button
              onClick={() => setRevealPartner(!revealPartner)}
              className="p-2 rounded-full hover:bg-white/[0.06] transition-colors"
              title="Reveal identity"
            >
              <Eye className="w-5 h-5 text-gray-400" />
            </button>
          )}
          <button className="p-2 rounded-full hover:bg-white/[0.06] transition-colors" title="Nuclear Block">
            <Shield className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {anonymousState === 'idle' && (
        <div className="flex-1 flex flex-col items-center justify-center px-8">
          <div className="w-24 h-24 rounded-full bg-zinc-900 flex items-center justify-center mb-6 border border-white/[0.06]">
            <Eye className="w-12 h-12 text-gray-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-200 mb-2">Anonymous Chat</h2>
          <p className="text-gray-500 text-center mb-8 max-w-sm">
            Connect with a random stranger for a one-on-one conversation. Your identity stays anonymous until you choose to reveal it.
          </p>
          <div className="flex items-center gap-2 text-gray-500 text-sm mb-8">
            <Shield className="w-4 h-4" />
            <span>End-to-end encrypted • No data stored</span>
          </div>
          <button
            onClick={connect}
            className="flex items-center gap-2 px-8 py-3 rounded-full bg-[#1d9bf0] text-white font-bold text-[16px] hover:bg-blue-500 transition-colors"
          >
            <Zap className="w-5 h-5" />
            Connect with a Stranger
          </button>
        </div>
      )}

      {anonymousState === 'searching' && (
        <div className="flex-1 flex flex-col items-center justify-center px-8">
          <div className="relative w-24 h-24 mb-6">
            <div className="absolute inset-0 rounded-full bg-[#1d9bf0]/20 animate-ping" />
            <div className="absolute inset-2 rounded-full bg-[#1d9bf0]/30 animate-pulse" />
            <div className="absolute inset-4 rounded-full bg-[#1d9bf0]/50 animate-pulse" style={{ animationDelay: '300ms' }} />
            <div className="absolute inset-6 rounded-full bg-[#1d9bf0] flex items-center justify-center">
              <Search className="w-8 h-8 text-white animate-pulse" />
            </div>
          </div>
          <h2 className="text-xl font-bold text-gray-200 mb-2">Finding someone...</h2>
          <p className="text-gray-500">Looking for a stranger to connect with</p>
        </div>
      )}

      {anonymousState === 'connected' && (
        <>
          <div className="flex items-center justify-center py-2 border-b border-white/[0.06]">
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900 border border-white/[0.06]">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-gray-300 text-[14px] font-medium">
                {revealPartner ? partner : `Stranger #${partner.slice(-2)}`}
              </span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            <div className="flex items-center justify-center">
              <span className="text-gray-600 text-[12px] bg-zinc-900/80 px-3 py-1 rounded-full">
                You&apos;re now chatting with a stranger
              </span>
            </div>

            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.isMine ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`px-3.5 py-2 rounded-2xl text-[15px] max-w-[75%] ${
                    msg.isMine
                      ? 'bg-[#1d9bf0] text-white rounded-br-md'
                      : 'bg-zinc-800 text-gray-200 rounded-bl-md'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Actions & Input */}
          <div className="shrink-0 border-t border-white/[0.06] p-3">
            <div className="flex items-center gap-2 mb-3">
              <button
                onClick={nextPartner}
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-full bg-zinc-900 border border-white/[0.06] text-gray-300 font-semibold text-[14px] hover:bg-zinc-800 transition-colors"
              >
                <SkipForward className="w-4 h-4" />
                Next
              </button>
              <button
                onClick={disconnect}
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 font-semibold text-[14px] hover:bg-red-500/20 transition-colors"
              >
                <PhoneOff className="w-4 h-4" />
                Disconnect
              </button>
            </div>
            <div className="flex items-center gap-2 bg-zinc-900 rounded-2xl px-3 py-1.5 border border-white/[0.06]">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Type a message..."
                className="flex-1 bg-transparent text-gray-200 placeholder-gray-500 text-[15px] outline-none py-1.5"
              />
              <button
                onClick={sendMessage}
                disabled={!inputText.trim()}
                className={`p-1.5 rounded-full transition-colors ${
                  inputText.trim() ? 'text-[#1d9bf0]' : 'text-gray-600'
                }`}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
