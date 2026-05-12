'use client';

import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Phone, Video, Info, Send, Smile, Paperclip, Shield, BadgeCheck } from 'lucide-react';
import { chats, getInitials, getAvatarColor } from '@/lib/mock-data';
import { useB94Store } from '@/components/b94-store';

const autoReplies = [
  "That's interesting! Tell me more 😊",
  "I totally agree with you!",
  "Hmm, I need to think about that...",
  "Great point! 👍",
  "Let me get back to you on that",
  "Sounds good to me!",
  "I was just thinking the same thing",
  "Ha, that's hilarious 😂",
];

export function ChatRoomScreen() {
  const { selectedChatId, goBack, currentUser } = useB94Store();
  const [messageText, setMessageText] = useState('');
  const chat = chats.find((c) => c.id === selectedChatId);
  const [localMessages, setLocalMessages] = useState<typeof chats[0]['messages']>(chat?.messages || []);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const replyIndexRef = useRef(0);
  const msgCounterRef = useRef(0);

  const currentUserId = currentUser?.id || 'u1';
  const otherUser = chat?.participants.find((p) => p.id !== currentUserId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [localMessages]);

  const handleSend = () => {
    if (!messageText.trim()) return;
    msgCounterRef.current += 1;
    const now = new Date();
    const newMsg = {
      id: `m-${msgCounterRef.current}`,
      chatId: selectedChatId || '',
      senderId: currentUserId,
      text: messageText.trim(),
      timestamp: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isRead: true,
    };
    setLocalMessages((prev) => [...prev, newMsg]);
    setMessageText('');

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      msgCounterRef.current += 1;
      replyIndexRef.current = (replyIndexRef.current + 1) % autoReplies.length;
      const reply = {
        id: `m-reply-${msgCounterRef.current}`,
        chatId: selectedChatId || '',
        senderId: otherUser?.id || '',
        text: autoReplies[replyIndexRef.current],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isRead: true,
      };
      setLocalMessages((prev) => [...prev, reply]);
    }, 1500);
  };

  if (!chat || !otherUser) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <p>Select a conversation</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen max-h-screen bg-black">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.06] bg-black/80 backdrop-blur-md shrink-0">
        <button onClick={goBack} className="p-1.5 rounded-full hover:bg-white/[0.06] transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-200" />
        </button>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-[12px] shrink-0"
          style={{ backgroundColor: getAvatarColor(otherUser.displayName) }}
        >
          {getInitials(otherUser.displayName)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <span className="font-bold text-[15px] text-gray-200 truncate">{otherUser.displayName}</span>
            {otherUser.isVerified && <BadgeCheck className="w-4 h-4 text-[#1d9bf0] fill-[#1d9bf0] shrink-0" />}
          </div>
          <p className="text-gray-500 text-[13px]">@{otherUser.username}</p>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-2 rounded-full hover:bg-white/[0.06] transition-colors">
            <Phone className="w-5 h-5 text-gray-400" />
          </button>
          <button className="p-2 rounded-full hover:bg-white/[0.06] transition-colors">
            <Video className="w-5 h-5 text-gray-400" />
          </button>
          <button className="p-2 rounded-full hover:bg-white/[0.06] transition-colors">
            <span title="Nuclear Block"><Shield className="w-5 h-5 text-gray-400" /></span>
          </button>
          <button className="p-2 rounded-full hover:bg-white/[0.06] transition-colors">
            <Info className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {/* Date separator */}
        <div className="flex items-center justify-center">
          <span className="text-gray-500 text-[12px] bg-zinc-900/80 px-3 py-1 rounded-full">Today</span>
        </div>

        {localMessages.map((msg, idx) => {
          const isMine = msg.senderId === currentUserId;
          const showAvatar = !isMine && (idx === 0 || localMessages[idx - 1].senderId === currentUserId);
          return (
            <div key={msg.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-2 max-w-[75%] ${isMine ? 'flex-row-reverse' : ''}`}>
                {!isMine && (
                  <div className="shrink-0 w-7 mt-auto">
                    {showAvatar ? (
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-white font-semibold text-[10px]"
                        style={{ backgroundColor: getAvatarColor(otherUser.displayName) }}
                      >
                        {getInitials(otherUser.displayName)}
                      </div>
                    ) : (
                      <div className="w-7" />
                    )}
                  </div>
                )}
                <div>
                  <div
                    className={`px-3.5 py-2 rounded-2xl text-[15px] leading-relaxed ${
                      isMine
                        ? 'bg-[#1d9bf0] text-white rounded-br-md'
                        : 'bg-zinc-800 text-gray-200 rounded-bl-md'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <div className={`text-[11px] text-gray-600 mt-0.5 ${isMine ? 'text-right' : 'text-left'}`}>
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex justify-start">
            <div className="flex gap-2 items-end">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-white font-semibold text-[10px] shrink-0"
                style={{ backgroundColor: getAvatarColor(otherUser.displayName) }}
              >
                {getInitials(otherUser.displayName)}
              </div>
              <div className="bg-zinc-800 rounded-2xl rounded-bl-md px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="shrink-0 border-t border-white/[0.06] p-3 bg-black">
        <div className="flex items-center gap-2 bg-zinc-900 rounded-2xl px-3 py-1.5 border border-white/[0.06]">
          <button className="p-1.5 rounded-full hover:bg-white/[0.06] transition-colors shrink-0">
            <Smile className="w-5 h-5 text-gray-400" />
          </button>
          <button className="p-1.5 rounded-full hover:bg-white/[0.06] transition-colors shrink-0">
            <Paperclip className="w-5 h-5 text-gray-400" />
          </button>
          <input
            ref={inputRef}
            type="text"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Start a new message"
            className="flex-1 bg-transparent text-gray-200 placeholder-gray-500 text-[15px] outline-none py-1.5"
          />
          <button
            onClick={handleSend}
            disabled={!messageText.trim()}
            className={`p-1.5 rounded-full transition-colors shrink-0 ${
              messageText.trim() ? 'text-[#1d9bf0] hover:bg-[#1d9bf0]/10' : 'text-gray-600'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
