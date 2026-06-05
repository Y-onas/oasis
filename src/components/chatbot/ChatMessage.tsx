/**
 * ChatMessage — Individual message bubble component.
 *
 * Renders user messages (right-aligned, brand-blue) and
 * bot messages (left-aligned, soft background) with optional
 * source links and confidence indicators.
 */

import { useRef, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import type { ChatMessage as ChatMessageType } from "@/chatbot/types";

interface ChatMessageProps {
  message: ChatMessageType;
  isLatest: boolean;
}

/**
 * Simple markdown-like renderer for bold (**text**) and links [text](url).
 * No dangerouslySetInnerHTML — builds React elements.
 */
function renderMessageText(text: string): React.ReactNode[] {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];

  lines.forEach((line, lineIdx) => {
    if (lineIdx > 0) elements.push(<br key={`br-${lineIdx}`} />);

    // Horizontal rule
    if (line.trim() === "---") {
      elements.push(
        <hr key={`hr-${lineIdx}`} className="my-2 border-gray-200" />,
      );
      return;
    }

    // Parse inline formatting
    const parts = line.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|📞|📧|🏥|📄|📅|🕐|📍|📋|🚨|👨‍⚕️|👋|😊|⚠️|➡️)/g);

    parts.forEach((part, partIdx) => {
      const key = `${lineIdx}-${partIdx}`;

      // Bold
      if (part.startsWith("**") && part.endsWith("**")) {
        elements.push(
          <strong key={key} className="font-semibold">
            {part.slice(2, -2)}
          </strong>,
        );
        return;
      }

      // Markdown link [text](url)
      const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const [, linkText, url] = linkMatch;
        if (url.startsWith("/")) {
          elements.push(
            <Link
              key={key}
              to={url}
              className="chatbot-link"
            >
              {linkText}
              <ExternalLink className="inline h-3 w-3 ml-0.5" />
            </Link>,
          );
        } else {
          elements.push(
            <a
              key={key}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="chatbot-link"
            >
              {linkText}
              <ExternalLink className="inline h-3 w-3 ml-0.5" />
            </a>,
          );
        }
        return;
      }

      // Bullet points
      if (part.startsWith("• ")) {
        elements.push(
          <span key={key} className="block pl-2">
            {part}
          </span>,
        );
        return;
      }

      // Italic *text*
      if (part.startsWith("*") && part.endsWith("*") && !part.startsWith("**")) {
        elements.push(
          <em key={key} className="text-gray-500 text-xs">
            {part.slice(1, -1)}
          </em>,
        );
        return;
      }

      // Plain text
      if (part) {
        elements.push(<span key={key}>{part}</span>);
      }
    });
  });

  return elements;
}

export function ChatMessage({ message, isLatest }: ChatMessageProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isLatest && ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [isLatest]);

  const isUser = message.role === "user";

  return (
    <div
      ref={ref}
      className={`chatbot-msg ${isUser ? "chatbot-msg-user" : "chatbot-msg-bot"} ${
        isLatest ? "chatbot-msg-enter" : ""
      }`}
    >
      {/* Avatar */}
      {!isUser && (
        <div className="chatbot-avatar">
          <span className="text-xs">🏥</span>
        </div>
      )}

      <div className={`chatbot-bubble ${isUser ? "chatbot-bubble-user" : "chatbot-bubble-bot"}`}>
        {/* Message text */}
        <div className="chatbot-text">
          {renderMessageText(message.text)}
        </div>

        {/* Source links */}
        {!isUser && message.sources && message.sources.length > 0 && (
          <div className="chatbot-sources">
            {message.sources.slice(0, 2).map((src, i) => (
              <Link
                key={i}
                to={src.page}
                className="chatbot-source-link"
              >
                📄 {src.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Typing indicator — three animated dots.
 */
export function TypingIndicator() {
  return (
    <div className="chatbot-msg chatbot-msg-bot chatbot-msg-enter">
      <div className="chatbot-avatar">
        <span className="text-xs">🏥</span>
      </div>
      <div className="chatbot-bubble chatbot-bubble-bot">
        <div className="chatbot-typing-dots">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}
