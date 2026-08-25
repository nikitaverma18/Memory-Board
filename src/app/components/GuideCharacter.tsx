'use client';

import React, { useState, useEffect, useCallback } from 'react';

export type GuideContext =
  | 'idle' |'welcome' |'empty' |'add-memory' |'saved' |'deleted' |'search' |'viewing';

interface GuideCharacterProps {
  context: GuideContext;
  memoryCount: number;
  onAddMemory?: () => void;
}

const MESSAGES: Record<GuideContext, string[]> = {
  idle: [
    "These are your saved memories. ⭐",
    "Need help finding a memory? Try search.",
    "Don't forget to star your important ones!",
    "Your board is looking great!",
  ],
  welcome: [
    "Welcome to your Memory Board! 👋",
    "This is where your memories live.",
    "Pin anything you don't want to forget!",
  ],
  empty: [
    "Hey! Want to save something?",
    "Click here to add a new memory.",
    "Your board is empty — let's fill it up!",
  ],
  'add-memory': [
    "Click here to add a new memory.",
    "Give it a title and description!",
    "You can set a reminder too! ⏰",
  ],
  saved: [
    "Memory saved! Great job! 🎉",
    "It's on your board now!",
    "Nice one! Keep it up! ✨",
  ],
  deleted: [
    "Memory removed from your board.",
    "Gone but not forgotten... well, actually forgotten. 😄",
  ],
  search: [
    "Need help finding a memory? Try search.",
    "Search by title or description!",
    "Filter by category too!",
  ],
  viewing: [
    "Here are the full details!",
    "You can edit or delete from here.",
  ],
};

function getRandomMessage(context: GuideContext): string {
  const msgs = MESSAGES[context];
  return msgs[Math.floor(Math.random() * msgs.length)];
}

export default function GuideCharacter({ context, memoryCount, onAddMemory }: GuideCharacterProps) {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [showBubble, setShowBubble] = useState(false);
  const [animClass, setAnimClass] = useState('guide-character');
  const [dismissed, setDismissed] = useState(false);
  const [bubbleKey, setBubbleKey] = useState(0);

  const triggerMessage = useCallback((ctx: GuideContext) => {
    const msg = getRandomMessage(ctx);
    setMessage(msg);
    setBubbleKey(k => k + 1);
    setShowBubble(true);
    const timer = setTimeout(() => setShowBubble(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  // Show character after mount
  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(true);
      triggerMessage(context === 'idle' && memoryCount === 0 ? 'welcome' : context);
    }, 800);
    return () => clearTimeout(t);
  }, []);

  // React to context changes
  useEffect(() => {
    if (!visible) return;
    if (context === 'saved') {
      setAnimClass('guide-character-celebrate');
      setTimeout(() => setAnimClass('guide-character'), 900);
    } else if (context === 'deleted') {
      setAnimClass('wiggle');
      setTimeout(() => setAnimClass('guide-character'), 500);
    } else if (context === 'add-memory') {
      setAnimClass('guide-character-bounce');
      setTimeout(() => setAnimClass('guide-character'), 700);
    }
    triggerMessage(context);
  }, [context]);

  // Rotate idle messages
  useEffect(() => {
    if (!visible || context !== 'idle') return;
    const interval = setInterval(() => {
      triggerMessage('idle');
    }, 12000);
    return () => clearInterval(interval);
  }, [visible, context, triggerMessage]);

  if (dismissed) return null;

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 transition-all duration-500 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
      }`}
    >
      {/* Speech bubble */}
      {showBubble && (
        <div
          key={bubbleKey}
          className="speech-bubble relative max-w-[220px] bg-white border border-border rounded-2xl rounded-br-sm px-4 py-3 shadow-modal"
        >
          {/* Close */}
          <button
            onClick={() => setShowBubble(false)}
            className="absolute -top-2 -right-2 w-5 h-5 bg-muted border border-border rounded-full text-muted-foreground hover:text-foreground flex items-center justify-center text-[10px] transition-colors"
          >
            ✕
          </button>
          <p className="text-[12px] text-foreground leading-relaxed">{message}</p>
          {/* Bubble tail */}
          <div className="absolute -bottom-2 right-4 w-4 h-4 bg-white border-r border-b border-border rotate-45 rounded-sm" />
          {/* Action hint for empty state */}
          {(context === 'empty' || context === 'add-memory') && onAddMemory && (
            <button
              onClick={onAddMemory}
              className="mt-2 text-[11px] text-primary font-600 hover:underline block"
            >
              + Add Memory →
            </button>
          )}
        </div>
      )}

      {/* Character body */}
      <div className="flex items-end gap-2">
        {/* Dismiss button */}
        <button
          onClick={() => setDismissed(true)}
          className="mb-1 text-[10px] text-muted-foreground hover:text-foreground transition-colors opacity-60 hover:opacity-100"
          title="Hide guide"
        >
          hide
        </button>

        <button
          onClick={() => {
            if (showBubble) {
              setShowBubble(false);
            } else {
              triggerMessage(context);
            }
          }}
          className={`${animClass} w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-center justify-center border-2 border-white cursor-pointer select-none`}
          title="Guide character — click for a tip!"
          aria-label="Guide character"
        >
          {/* Face SVG */}
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Head */}
            <circle cx="16" cy="16" r="14" fill="#FDE68A" />
            {/* Eyes */}
            <ellipse cx="11" cy="13" rx="2.2" ry="2.5" fill="#1e293b" />
            <ellipse cx="21" cy="13" rx="2.2" ry="2.5" fill="#1e293b" />
            {/* Eye shine */}
            <circle cx="12" cy="12" r="0.8" fill="white" />
            <circle cx="22" cy="12" r="0.8" fill="white" />
            {/* Smile */}
            <path d="M10 20 Q16 25 22 20" stroke="#92400e" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            {/* Cheeks */}
            <ellipse cx="8.5" cy="18" rx="2.5" ry="1.5" fill="#fca5a5" opacity="0.5" />
            <ellipse cx="23.5" cy="18" rx="2.5" ry="1.5" fill="#fca5a5" opacity="0.5" />
          </svg>
        </button>
      </div>
    </div>
  );
}
