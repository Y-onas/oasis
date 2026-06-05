/**
 * Chatbot — Main chat widget with floating button and slide-up panel.
 *
 * Features:
 *   - Floating FAB (bottom-right) with pulse animation
 *   - Glassmorphism chat panel with smooth open/close
 *   - Message history with auto-scroll
 *   - Typing indicator during "thinking"
 *   - Quick actions for common queries
 *   - Bilingual (EN/AM) via existing i18n system
 *   - Session memory for contextual follow-ups
 *   - Mobile-responsive (full-screen on small viewports)
 *   - Keyboard accessible (Enter to send, Escape to close)
 *   - Rate limiting (client-side debounce, 30 msg/session cap)
 */

import { useState, useRef, useCallback, useEffect } from "react";
import { MessageCircle, X, Send, RotateCcw, Minus } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import type { ChatMessage as ChatMessageType, ConversationState } from "@/chatbot/types";
import {
  generateResponse,
  handleQuickAction,
  sanitizeInput,
} from "@/chatbot/response-generator";
import {
  createInitialState,
  updateState,
  enrichQueryWithContext,
} from "@/chatbot/conversation-memory";
import { ChatMessage, TypingIndicator } from "./ChatMessage";
import { QuickActions } from "./QuickActions";

/* ────────────────────────────────────────────────────────── */
/*  Constants                                                  */
/* ────────────────────────────────────────────────────────── */

const MAX_MESSAGES_PER_SESSION = 60;
const TYPING_DELAY_MS = 400;
const DEBOUNCE_MS = 300;

function makeId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/* ────────────────────────────────────────────────────────── */
/*  Component                                                  */
/* ────────────────────────────────────────────────────────── */

export function Chatbot() {
  const { language } = useLanguage();
  const lang = (language === "am" ? "am" : "en") as "en" | "am";

  /* ── State ─────────────────────────────────────────── */
  const [isOpen, setIsOpen] = useState(() => {
    try {
      const saved = localStorage.getItem('oasis-chatbot-open');
      return saved === 'true';
    } catch {
      return false;
    }
  });
  const [isMinimized, setIsMinimized] = useState(() => {
    try {
      const saved = localStorage.getItem('oasis-chatbot-minimized');
      return saved === 'true';
    } catch {
      return false;
    }
  });
  const [messages, setMessages] = useState<ChatMessageType[]>(() => {
    try {
      const saved = localStorage.getItem('oasis-chatbot-messages');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [convState, setConvState] = useState<ConversationState>(() => {
    try {
      const saved = localStorage.getItem('oasis-chatbot-state');
      return saved ? JSON.parse(saved) : createInitialState();
    } catch {
      return createInitialState();
    }
  });
  const [lastSendTime, setLastSendTime] = useState(0);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /* ── Persist state to localStorage ─────────────────── */
  useEffect(() => {
    try {
      localStorage.setItem('oasis-chatbot-open', String(isOpen));
    } catch {}
  }, [isOpen]);

  useEffect(() => {
    try {
      localStorage.setItem('oasis-chatbot-minimized', String(isMinimized));
    } catch {}
  }, [isMinimized]);

  useEffect(() => {
    try {
      localStorage.setItem('oasis-chatbot-messages', JSON.stringify(messages));
    } catch {}
  }, [messages]);

  useEffect(() => {
    try {
      localStorage.setItem('oasis-chatbot-state', JSON.stringify(convState));
    } catch {}
  }, [convState]);

  /* ── Auto-scroll ───────────────────────────────────── */
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  /* ── Focus input when opening ──────────────────────── */
  useEffect(() => {
    if (isOpen && !isMinimized && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen, isMinimized]);

  /* ── Keyboard shortcut (Escape to close) ───────────── */
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  /* ── Welcome message on first open ─────────────────── */
  const handleOpen = useCallback(() => {
    setIsOpen(true);
    setIsMinimized(false);
    if (messages.length === 0) {
      const welcome: ChatMessageType = {
        id: makeId(),
        role: "bot",
        text:
          lang === "am"
            ? "ሰላም! 👋 እኔ የኦአሲስ ENT ማዕከል ረዳት ነኝ። ስለ ሐኪሞቻችን፣ አገልግሎቶቻችን፣ ቀጠሮ ስለመያዝ ወይም ሌላ ማንኛውንም ጥያቄ ልረዳዎት እችላለሁ።"
            : "Hello! 👋 I'm the Oasis ENT Center assistant. I can help you find information about our doctors, services, appointments, and more. What would you like to know?",
        timestamp: Date.now(),
        quickActions: [
          "ENT Services",
          "Find a Doctor",
          "Opening Hours",
          "Contact Us",
          "Emergency",
        ],
      };
      setMessages([welcome]);
    }
  }, [messages.length, lang]);

  /* ── Send message ──────────────────────────────────── */
  const sendMessage = useCallback(
    (rawText: string) => {
      const text = sanitizeInput(rawText);
      if (!text) return;

      // Rate limiting
      const now = Date.now();
      if (now - lastSendTime < DEBOUNCE_MS) return;
      if (convState.messageCount >= MAX_MESSAGES_PER_SESSION) {
        const limitMsg: ChatMessageType = {
          id: makeId(),
          role: "bot",
          text:
            lang === "am"
              ? "የሚፈቀደውን የጥያቄ ብዛት ደርሰዋል። ለበለጠ እርዳታ ይደውሉ **+251 940 671 111**"
              : "You've reached the message limit for this session. For more help, please call **+251 940 671 111** or refresh the page to start a new session.",
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, limitMsg]);
        return;
      }

      setLastSendTime(now);

      // Add user message
      const userMsg: ChatMessageType = {
        id: makeId(),
        role: "user",
        text,
        timestamp: now,
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");

      // Show typing indicator
      setIsTyping(true);

      // Simulate "thinking" delay then respond
      setTimeout(() => {
        // Enrich with context
        const enrichedQuery = enrichQueryWithContext(text, convState, messages);

        // Generate response
        const response = generateResponse(enrichedQuery, lang);

        // Update conversation state
        const newState = updateState(
          convState,
          response.intent,
          response.category,
          response.topicTitle,
        );
        setConvState(newState);

        // Add bot message
        const botMsg: ChatMessageType = {
          id: makeId(),
          role: "bot",
          text: response.text,
          timestamp: Date.now(),
          sources: response.sources,
          confidence: response.confidence,
          quickActions: response.quickActions,
        };

        setMessages((prev) => [...prev, botMsg]);
        setIsTyping(false);
      }, TYPING_DELAY_MS + Math.random() * 200);
    },
    [convState, messages, lang, lastSendTime],
  );

  /* ── Quick action handler ──────────────────────────── */
  const handleQuickActionClick = useCallback(
    (action: string) => {
      // Add as user message
      const userMsg: ChatMessageType = {
        id: makeId(),
        role: "user",
        text: action,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, userMsg]);

      setIsTyping(true);

      setTimeout(() => {
        const response = handleQuickAction(action, lang);
        const newState = updateState(
          convState,
          response.intent,
          response.category,
          response.topicTitle,
        );
        setConvState(newState);

        const botMsg: ChatMessageType = {
          id: makeId(),
          role: "bot",
          text: response.text,
          timestamp: Date.now(),
          sources: response.sources,
          confidence: response.confidence,
        };
        setMessages((prev) => [...prev, botMsg]);
        setIsTyping(false);
      }, TYPING_DELAY_MS);
    },
    [convState, lang],
  );

  /* ── Reset ─────────────────────────────────────────── */
  const resetChat = useCallback(() => {
    // Clear state and localStorage
    setMessages([]);
    setConvState(createInitialState());
    setIsTyping(false);
    try {
      localStorage.removeItem('oasis-chatbot-messages');
      localStorage.removeItem('oasis-chatbot-state');
    } catch {}
    
    // Immediately show welcome message
    const welcome: ChatMessageType = {
      id: makeId(),
      role: "bot",
      text:
        lang === "am"
          ? "ሰላም! 👋 እኔ የኦአሲስ ENT ማዕከል ረዳት ነኝ። ስለ ሐኪሞቻችን፣ አገልግሎቶቻችን፣ ቀጠሮ ስለመያዝ ወይም ሌላ ማንኛውንም ጥያቄ ልረዳዎት እችላለሁ።"
          : "Hello! 👋 I'm the Oasis ENT Center assistant. I can help you find information about our doctors, services, appointments, and more. What would you like to know?",
      timestamp: Date.now(),
      quickActions: [
        "ENT Services",
        "Find a Doctor",
        "Opening Hours",
        "Contact Us",
        "Emergency",
      ],
    };
    setMessages([welcome]);
  }, [lang]);

  /* ── Form submit ───────────────────────────────────── */
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  /* ────────────────────────────────────────────────────── */
  /*  Render                                                */
  /* ────────────────────────────────────────────────────── */

  return (
    <>
      {/* ── Floating Action Button ──────────────────── */}
      {!isOpen && (
        <button
          onClick={handleOpen}
          className="chatbot-fab"
          aria-label={lang === "am" ? "ረዳት ይክፈቱ" : "Open chat assistant"}
          id="chatbot-fab"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="chatbot-fab-pulse" />
        </button>
      )}

      {/* ── Chat Panel ──────────────────────────────── */}
      {isOpen && (
        <div
          className={`chatbot-panel ${isMinimized ? "chatbot-panel-minimized" : ""}`}
          role="dialog"
          aria-label={lang === "am" ? "የኦአሲስ ENT ረዳት" : "Oasis ENT Assistant"}
        >
          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <div className="chatbot-header-avatar">🏥</div>
              <div>
                <h3 className="chatbot-header-title">
                  {lang === "am" ? "ኦአሲስ ENT ረዳት" : "Oasis ENT Assistant"}
                </h3>
                <span className="chatbot-header-status">
                  <span className="chatbot-status-dot" />
                  {lang === "am" ? "ዝግጁ" : "Online"}
                </span>
              </div>
            </div>
            <div className="chatbot-header-actions">
              <button
                onClick={resetChat}
                className="chatbot-header-btn"
                aria-label="Reset chat"
                title="Reset chat"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="chatbot-header-btn"
                aria-label="Minimize"
                title="Minimize"
              >
                <Minus className="h-4 w-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="chatbot-header-btn"
                aria-label="Close chat"
                title="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Body (hidden when minimized) */}
          {!isMinimized && (
            <>
              {/* Disclaimer */}
              <div className="chatbot-disclaimer">
                {lang === "am"
                  ? "ⓘ ይህ ረዳት የድረ-ገጽ መረጃን ብቻ ይጠቀማል። የሕክምና ምክር አይሰጥም።"
                  : "ⓘ This assistant uses website information only. It does not provide medical advice."}
              </div>

              {/* Messages */}
              <div className="chatbot-messages" ref={scrollRef}>
                {messages.map((msg, i) => (
                  <div key={msg.id}>
                    <ChatMessage
                      message={msg}
                      isLatest={i === messages.length - 1 && !isTyping}
                    />
                    {/* Show quick actions after bot messages that have them */}
                    {msg.role === "bot" &&
                      msg.quickActions &&
                      i === messages.length - 1 &&
                      !isTyping && (
                        <div className="px-4 pb-2">
                          <QuickActions
                            onAction={handleQuickActionClick}
                            actions={msg.quickActions}
                          />
                        </div>
                      )}
                  </div>
                ))}
                {isTyping && <TypingIndicator />}
              </div>

              {/* Input */}
              <form onSubmit={onSubmit} className="chatbot-input-area">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    lang === "am"
                      ? "ጥያቄዎን ይፃፉ..."
                      : "Ask about our doctors, services, hours..."
                  }
                  className="chatbot-input"
                  maxLength={500}
                  disabled={isTyping}
                  aria-label={lang === "am" ? "መልእክትዎን ይፃፉ" : "Type your message"}
                  id="chatbot-input"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="chatbot-send-btn"
                  aria-label={lang === "am" ? "ይላኩ" : "Send message"}
                  id="chatbot-send"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </>
  );
}
