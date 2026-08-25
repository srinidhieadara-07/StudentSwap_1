'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  MessageSquare,
  ShieldCheck,
  MapPin,
  Sparkles,
  ArrowLeft,
  Info,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

function InboxContent() {
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const { error } = useToast();
  const {
    conversations,
    activeConversation,
    setActiveConversationId,
    messages,
    sendMessage,
    isTyping,
    typingUser,
    markConversationAsRead,
  } = useChat();

  const [inputContent, setInputContent] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sync active conversation from query params if present
  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      setActiveConversationId(idParam);
      markConversationAsRead(idParam);
    } else if (!activeConversation && conversations.length > 0) {
      setActiveConversationId(conversations[0].id);
      markConversationAsRead(conversations[0].id);
    }
  }, [searchParams, conversations, activeConversation, setActiveConversationId, markConversationAsRead]);

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputContent.trim() || isSending) return;

    setIsSending(true);
    try {
      await sendMessage(inputContent);
      setInputContent('');
    } catch {
      error('Message failed to send', 'Please check your connection and try again.');
    } finally {
      setIsSending(false);
    }
  };

  const getOtherMember = (conv: typeof activeConversation) => {
    if (!conv || !conv.members) return null;
    return conv.members.find((m) => m.user_id !== user?.id)?.profile || conv.members[0]?.profile;
  };

  const otherUser = getOtherMember(activeConversation);

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8">
      <div className="bg-surface-container-low rounded-[2.5rem] border border-outline-variant/30 overflow-hidden shadow-xl min-h-[750px] grid grid-cols-1 md:grid-cols-12">
        {/* Left: Conversation List */}
        <div className={`md:col-span-4 border-r border-outline-variant/30 bg-surface flex flex-col ${activeConversation ? 'hidden md:flex' : 'flex'}`}>
          {/* Inbox Header */}
          <div className="p-6 border-b border-outline-variant/30 flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl text-on-surface uppercase leading-none">Campus Inbox</h2>
              <p className="text-xs text-on-surface-variant mt-1">Real-time student chat & meetup coordination</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-xs">
              {conversations.length}
            </div>
          </div>

          {/* Conversations Scrollable List */}
          <div className="flex-1 overflow-y-auto divide-y divide-outline-variant/20">
            {conversations.length > 0 ? (
              conversations.map((conv) => {
                const partner = conv.members?.find((m) => m.user_id !== user?.id)?.profile;
                const isSelected = activeConversation?.id === conv.id;
                return (
                  <div
                    key={conv.id}
                    onClick={() => {
                      setActiveConversationId(conv.id);
                      markConversationAsRead(conv.id);
                    }}
                    className={`p-4 transition-colors cursor-pointer flex items-start gap-3.5 ${
                      isSelected
                        ? 'bg-surface-container-high border-l-4 border-primary'
                        : 'hover:bg-surface-container-low'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-primary-fixed flex items-center justify-center font-display text-lg text-primary shrink-0 overflow-hidden shadow-sm">
                      {partner?.avatar_url ? (
                        <img src={partner.avatar_url} alt={partner.full_name} className="w-full h-full object-cover" />
                      ) : (
                        partner?.full_name?.slice(0, 1) || 'S'
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-headline font-bold text-sm text-on-surface truncate">
                          {partner?.full_name || 'Verified Student'}
                        </h4>
                        {conv.unread_count && conv.unread_count > 0 ? (
                          <span className="w-5 h-5 rounded-full bg-primary text-on-primary text-[10px] font-bold flex items-center justify-center">
                            {conv.unread_count}
                          </span>
                        ) : null}
                      </div>

                      {conv.listing && (
                        <p className="text-xs font-semibold text-secondary truncate mb-0.5">
                          Item: {conv.listing.title}
                        </p>
                      )}

                      <p className="text-xs text-on-surface-variant truncate">
                        {conv.last_message?.content || 'No messages yet'}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-8 text-center text-on-surface-variant space-y-2">
                <MessageSquare className="w-8 h-8 mx-auto text-outline-variant" />
                <p className="text-sm font-headline font-bold">No active conversations</p>
                <p className="text-xs">Browse items and click &quot;Request Item&quot; to start chatting with campus sellers.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right: Active Chat Window */}
        <div className={`md:col-span-8 flex flex-col bg-surface-container-low/50 ${!activeConversation ? 'hidden md:flex' : 'flex'}`}>
          {activeConversation ? (
            <>
              {/* Chat Header */}
              <div className="p-4 sm:p-5 bg-surface border-b border-outline-variant/30 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    onClick={() => setActiveConversationId(null)}
                    className="md:hidden p-1.5 rounded-full text-on-surface-variant hover:bg-surface-variant"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>

                  <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center font-bold text-primary shrink-0 overflow-hidden shadow-sm">
                    {otherUser?.avatar_url ? (
                      <img src={otherUser.avatar_url} alt={otherUser.full_name} className="w-full h-full object-cover" />
                    ) : (
                      otherUser?.full_name?.slice(0, 1) || 'S'
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-headline font-extrabold text-base text-on-surface truncate">
                        {otherUser?.full_name || 'Campus Student'}
                      </h3>
                      <span title="Verified College Email">
                        <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant truncate">
                      {otherUser?.college || 'Verified College'} {otherUser?.course ? `• ${otherUser.course}` : ''}
                    </p>
                  </div>
                </div>

                {/* Attached Listing Mini Card */}
                {activeConversation.listing && (
                  <Link
                    href={`/listings/${activeConversation.listing.id}`}
                    className="hidden sm:flex items-center gap-2 p-2 rounded-2xl bg-surface-container hover:bg-surface-container-high transition-colors border border-outline-variant/30 text-xs shrink-0 max-w-xs truncate"
                  >
                    <div className="w-7 h-7 rounded-lg overflow-hidden bg-surface shrink-0">
                      {activeConversation.listing.images?.[0]?.storage_path ? (
                        <img
                          src={activeConversation.listing.images[0].storage_path}
                          alt="Thumb"
                          className="w-full h-full object-cover"
                        />
                      ) : null}
                    </div>
                    <span className="font-headline font-bold text-on-surface truncate">
                      {activeConversation.listing.title}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-primary shrink-0" />
                  </Link>
                )}
              </div>

              {/* Safety Alert Notice */}
              <div className="bg-surface-container-high/80 px-4 py-2 text-[11px] text-on-surface-variant flex items-center gap-2 border-b border-outline-variant/20">
                <Info className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>
                  Safety Reminder: Keep chats on Studentswap. Meet in public campus spots during daylight hours.
                </span>
              </div>

              {/* Messages Stream */}
              <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
                {messages.map((msg) => {
                  const isMe = msg.sender_id === user?.id;
                  const time = new Date(msg.created_at).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-md px-5 py-3.5 rounded-3xl shadow-sm text-sm leading-relaxed ${
                          isMe
                            ? 'bg-primary text-on-primary rounded-br-sm'
                            : 'bg-surface text-on-surface border border-outline-variant/30 rounded-bl-sm'
                        }`}
                      >
                        <p>{msg.content}</p>
                      </div>
                      <span className="text-[10px] text-on-surface-variant mt-1 px-2 font-medium">
                        {time}
                      </span>
                    </div>
                  );
                })}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex items-center gap-2 text-xs text-on-surface-variant italic">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-primary animate-bounce" />
                      <span className="w-2 h-2 rounded-full bg-primary animate-bounce delay-100" />
                      <span className="w-2 h-2 rounded-full bg-primary animate-bounce delay-200" />
                    </div>
                    <span>{typingUser?.full_name || 'Partner'} is typing...</span>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Form */}
              <form
                onSubmit={handleSend}
                className="p-4 bg-surface border-t border-outline-variant/30 flex items-center gap-3"
              >
                <input
                  type="text"
                  value={inputContent}
                  onChange={(e) => setInputContent(e.target.value)}
                  placeholder="Type a message (e.g. When are you free to meet up?)..."
                  className="flex-1 bg-surface-container-low border border-outline-variant/40 rounded-full px-5 py-3.5 text-sm font-headline text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary shadow-sm"
                />
                <button
                  type="submit"
                  disabled={!inputContent.trim() || isSending}
                  className="w-12 h-12 rounded-full bg-primary hover:bg-primary/90 text-on-primary flex items-center justify-center transition-transform hover:scale-105 disabled:opacity-40 shadow-md shrink-0"
                  aria-label="Send message"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-surface-container text-primary flex items-center justify-center">
                <MessageSquare className="w-8 h-8" />
              </div>
              <h3 className="font-headline font-extrabold text-xl text-on-surface">Select a Conversation</h3>
              <p className="text-xs text-on-surface-variant max-w-xs">
                Pick a chat from the left panel to view messages and coordinate safe meetups.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function InboxPage() {
  return (
    <Suspense fallback={<div className="max-w-container-max mx-auto p-12 text-center text-sm font-headline">Loading inbox...</div>}>
      <InboxContent />
    </Suspense>
  );
}
