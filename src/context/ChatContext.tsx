'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Conversation, Message, Profile, Listing } from '@/types/database';
import { MOCK_CONVERSATIONS, MOCK_MESSAGES, MOCK_PROFILES } from '@/lib/data/mock-data';
import { supabase } from '@/lib/supabase/client';
import { useAuth } from './AuthContext';

interface ChatContextType {
  conversations: Conversation[];
  activeConversation: Conversation | null;
  setActiveConversationId: (id: string | null) => void;
  messages: Message[];
  unreadTotal: number;
  isTyping: boolean;
  typingUser: Profile | null;
  sendMessage: (content: string) => Promise<boolean>;
  startConversationWithSeller: (listing: Listing) => Promise<string>;
  markConversationAsRead: (conversationId: string) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [messagesMap, setMessagesMap] = useState<Record<string, Message[]>>(MOCK_MESSAGES);
  const [isTyping, setIsTyping] = useState(false);
  const [typingUser, setTypingUser] = useState<Profile | null>(null);

  const activeConversation = conversations.find((c) => c.id === activeConversationId) || null;
  const currentMessages = activeConversationId ? messagesMap[activeConversationId] || [] : [];

  // Calculate unread count
  const unreadTotal = conversations.reduce((sum, conv) => sum + (conv.unread_count || 0), 0);

  // Set up Supabase Realtime broadcast and changes
  useEffect(() => {
    if (!activeConversationId) return;

    const channel = supabase.channel(`conversation:${activeConversationId}`, {
      config: {
        broadcast: { ack: true },
        presence: { key: user?.id || 'guest' },
      },
    });

    channel
      .on('broadcast', { event: 'new_message' }, ({ payload }) => {
        const msg = payload as Message;
        setMessagesMap((prev) => ({
          ...prev,
          [activeConversationId]: [...(prev[activeConversationId] || []), msg],
        }));
      })
      .on('broadcast', { event: 'typing' }, ({ payload }) => {
        if (payload.userId !== user?.id) {
          setIsTyping(true);
          setTypingUser(payload.profile || null);
          setTimeout(() => {
            setIsTyping(false);
            setTypingUser(null);
          }, 3000);
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [activeConversationId, user]);

  const markConversationAsRead = (conversationId: string) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === conversationId ? { ...c, unread_count: 0 } : c))
    );
  };

  const sendMessage = async (content: string): Promise<boolean> => {
    if (!content.trim() || !activeConversationId || !user) return false;

    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      conversation_id: activeConversationId,
      sender_id: user.id,
      content: content.trim(),
      is_system: false,
      created_at: new Date().toISOString(),
      sender: user,
    };

    // Optimistic UI update
    setMessagesMap((prev) => ({
      ...prev,
      [activeConversationId]: [...(prev[activeConversationId] || []), newMsg],
    }));

    // Update conversation last message
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConversationId
          ? {
              ...c,
              last_message: newMsg,
              updated_at: new Date().toISOString(),
            }
          : c
      )
    );

    // Broadcast message via Supabase Realtime
    try {
      await supabase.channel(`conversation:${activeConversationId}`).send({
        type: 'broadcast',
        event: 'new_message',
        payload: newMsg,
      });

      // Save to Supabase messages table if active
      await supabase.from('messages').insert({
        id: newMsg.id,
        conversation_id: activeConversationId,
        sender_id: user.id,
        content: content.trim(),
      });
    } catch {
      // Optimistic update maintained
    }

    return true;
  };

  const startConversationWithSeller = async (listing: Listing): Promise<string> => {
    if (!user) return '';

    // Check if conversation already exists for this listing
    const existing = conversations.find(
      (c) =>
        c.listing_id === listing.id &&
        c.members?.some((m) => m.user_id === user.id)
    );

    if (existing) {
      setActiveConversationId(existing.id);
      return existing.id;
    }

    // Create new conversation
    const newConvId = `conv-${Date.now()}`;
    const sellerProfile = listing.owner || MOCK_PROFILES[listing.owner_id] || {
      id: listing.owner_id,
      email: 'seller@college.edu',
      full_name: 'Verified Seller',
      avatar_url: null,
      college: 'Campus College',
      course: null,
      graduation_year: null,
      campus_location: listing.campus_location,
      bio: '',
      is_verified: true,
      is_banned: false,
      rating: 5.0,
      review_count: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const initialSystemMessage: Message = {
      id: `sys-${Date.now()}`,
      conversation_id: newConvId,
      sender_id: user.id,
      content: `👋 Hi! I am interested in your listing: "${listing.title}". Is it still available to meet up?`,
      is_system: false,
      created_at: new Date().toISOString(),
      sender: user,
    };

    const newConversation: Conversation = {
      id: newConvId,
      listing_id: listing.id,
      listing,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      members: [
        {
          conversation_id: newConvId,
          user_id: user.id,
          last_read_at: new Date().toISOString(),
          joined_at: new Date().toISOString(),
          profile: user,
        },
        {
          conversation_id: newConvId,
          user_id: listing.owner_id,
          last_read_at: new Date().toISOString(),
          joined_at: new Date().toISOString(),
          profile: sellerProfile,
        },
      ],
      last_message: initialSystemMessage,
      unread_count: 0,
    };

    setConversations((prev) => [newConversation, ...prev]);
    setMessagesMap((prev) => ({
      ...prev,
      [newConvId]: [initialSystemMessage],
    }));

    setActiveConversationId(newConvId);
    return newConvId;
  };

  return (
    <ChatContext.Provider
      value={{
        conversations,
        activeConversation,
        setActiveConversationId,
        messages: currentMessages,
        unreadTotal,
        isTyping,
        typingUser,
        sendMessage,
        startConversationWithSeller,
        markConversationAsRead,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}
