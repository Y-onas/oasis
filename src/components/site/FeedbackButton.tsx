import { MessageSquare } from "lucide-react";
import { useState } from "react";

export function FeedbackButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Feedback Tab Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-0 right-0 z-50 flex items-center justify-center text-white shadow-lg transition-all hover:opacity-90"
        style={{
          width: "100px",
          height: "100px",
          clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
          transformOrigin: "bottom right",
          background: "linear-gradient(to bottom right, #106D97, #318BB9)",
        }}
        aria-label="Open Feedback"
      >
        <span
          className="font-semibold text-sm"
          style={{
            transform: "rotate(-45deg) translate(10px, 10px)",
            whiteSpace: "nowrap",
          }}
        >
          Feedback
        </span>
      </button>

      {/* Feedback Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-2xl font-bold text-dark-teal flex items-center gap-2">
                <MessageSquare className="h-6 w-6 text-primary-blue" />
                Send Feedback
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="text-sm text-foreground mb-4">
              We'd love to hear your thoughts! Please share your feedback with us.
            </p>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full rounded-lg border border-border px-4 py-2 text-sm focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/20"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full rounded-lg border border-border px-4 py-2 text-sm focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/20"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full rounded-lg border border-border px-4 py-2 text-sm focus:border-primary-blue focus:outline-none focus:ring-2 focus:ring-primary-blue/20"
                  placeholder="Share your feedback..."
                ></textarea>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 rounded-lg border-2 border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-medical"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-primary-blue px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-dark-teal hover:shadow-md"
                >
                  Send Feedback
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
