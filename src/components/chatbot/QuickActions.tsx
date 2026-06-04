/**
 * QuickActions — Pill-shaped shortcut buttons for common queries.
 */

import { Stethoscope, UserSearch, Clock, Phone, AlertTriangle } from "lucide-react";

interface QuickActionsProps {
  onAction: (action: string) => void;
  actions?: string[];
}

const DEFAULT_ACTIONS = [
  "ENT Services",
  "Find a Doctor",
  "Opening Hours",
  "Contact Us",
  "Emergency",
];

const ACTION_ICONS: Record<string, React.ReactNode> = {
  "ENT Services": <Stethoscope className="h-3.5 w-3.5" />,
  "Find a Doctor": <UserSearch className="h-3.5 w-3.5" />,
  "Opening Hours": <Clock className="h-3.5 w-3.5" />,
  "Contact Us": <Phone className="h-3.5 w-3.5" />,
  "Emergency": <AlertTriangle className="h-3.5 w-3.5" />,
};

export function QuickActions({ onAction, actions }: QuickActionsProps) {
  const items = actions ?? DEFAULT_ACTIONS;

  return (
    <div className="chatbot-quick-actions">
      {items.map((action) => (
        <button
          key={action}
          onClick={() => onAction(action)}
          className="chatbot-quick-btn"
          type="button"
        >
          {ACTION_ICONS[action] && (
            <span className="chatbot-quick-icon">{ACTION_ICONS[action]}</span>
          )}
          {action}
        </button>
      ))}
    </div>
  );
}
