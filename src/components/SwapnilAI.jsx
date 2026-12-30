
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "./SwapnilAI.css";

const API_URL = "http://localhost:5000/api/chat";

const suggestions = [
  "Tell me about Swapnil",
  "What are his main projects?",
  "What leadership roles does he hold?",
  "How can I collaborate with him?",
];

const welcomeMessage = {
  role: "assistant",
  content:
    "Hello again! 👋 What would you like to know about Swapnil?",
};

function SwapnilAI() {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hey there! 👋 I'm Swapnil AI, your personal guide to Swapnil's journey, projects, skills and experiences. What would you like to know?",
    },
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [error, setError] = useState("");

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const inputRef = useRef(null);

  // Automatically scroll to the latest message.
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isLoading, error]);

  // Focus the input when the chat opens.
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  // Stop voice features when the component unmounts.
  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Speak AI responses when voice output is enabled.
  const speakResponse = (text) => {
    if (
      !voiceEnabled ||
      !("speechSynthesis" in window)
    ) {
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(
      text.replace(/[*#`|]/g, " ")
    );

    utterance.lang = "en-IN";
    utterance.rate = 1;
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
  };

  // Send a message to the backend.
  const sendMessage = async (text = input) => {
    const message = text.trim();

    if (!message || isLoading) return;

    setError("");
    setInput("");

    const previousMessages = messages
      .filter(
        (item) =>
          (item.role === "user" ||
            item.role === "assistant") &&
          typeof item.content === "string"
      )
      .slice(-10);

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        content: message,
      },
    ]);

    setIsLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
          history: previousMessages,
        }),
      });

      let data;

      try {
        data = await response.json();
      } catch {
        throw new Error(
          "The server returned an invalid response."
        );
      }

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            `AI request failed (${response.status}).`
        );
      }

      const reply =
        typeof data.reply === "string"
          ? data.reply.trim()
          : "";

      if (!reply) {
        throw new Error(
          "The AI returned an empty response. Please try again."
        );
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: reply,
        },
      ]);

      speakResponse(reply);
    } catch (err) {
      console.error(
        "Swapnil AI request failed:",
        err
      );

      setError(
        err.message === "Failed to fetch"
          ? "Unable to connect to Swapnil AI. Please check whether the backend is running."
          : err.message ||
              "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Browser voice recognition.
  const toggleVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError(
        "Voice input is not supported by this browser. Please use text input."
      );
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      setError("");
    };

    recognition.onresult = (event) => {
      const transcript =
        event.results[0][0].transcript;

      setInput(transcript);
    };

    recognition.onerror = () => {
      setError(
        "Voice recognition failed. Please try again."
      );
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch (err) {
      console.error("Voice input error:", err);
      setError("Unable to start voice recognition.");
      setIsListening(false);
    }
  };

  // Clear the conversation.
  const clearConversation = () => {
    setMessages([welcomeMessage]);
    setError("");
    setInput("");

    recognitionRef.current?.stop();
    setIsListening(false);

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  // Close the chat.
  const handleClose = () => {
    setIsOpen(false);

    recognitionRef.current?.stop();
    setIsListening(false);

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  return (
    <div className="swapnil-ai-container">

      {/* Floating launcher */}
      {!isOpen && (
        <button
          className="swapnil-ai-launcher"
          onClick={() => setIsOpen(true)}
          aria-label="Open Swapnil AI assistant"
          title="Chat with Swapnil AI"
        >
          <span className="ai-launcher-icon">
            ✦
          </span>

          <span className="ai-launcher-text">
            Ask Swapnil AI
          </span>

          <span className="ai-launcher-dot"></span>
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <section
          className="swapnil-ai-window"
          aria-label="Swapnil AI chat"
        >

          {/* Header */}
          <header className="ai-header">
            <div className="ai-header-profile">

              <div className="ai-avatar">
                SA<span>.</span>
                <span className="ai-avatar-status"></span>
              </div>

              <div>
                <h3>Swapnil AI</h3>

                <p>
                  <span className="ai-online-dot"></span>
                  Your personal AI assistant
                </p>
              </div>
            </div>

            <div className="ai-header-actions">
              <button
                onClick={clearConversation}
                title="Clear conversation"
                aria-label="Clear conversation"
              >
                ↻
              </button>

              <button
                onClick={handleClose}
                title="Close chat"
                aria-label="Close chat"
              >
                ×
              </button>
            </div>
          </header>

          {/* Messages */}
          <div className="ai-chat-body">

            <div className="ai-date-label">
              YOUR CONVERSATION WITH SWAPNIL AI
            </div>

            {/* Welcome section */}
            {messages.length === 1 && (
              <div className="ai-welcome">

                <div className="ai-welcome-icon">
                  ✦
                </div>

                <h2>Hey, welcome!</h2>

                <p>
                  Curious about Swapnil's work,
                  skills or journey? I'm here to help.
                </p>

                <div className="ai-suggestions">

                  <span>TRY ASKING</span>

                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() =>
                        sendMessage(suggestion)
                      }
                      disabled={isLoading}
                    >
                      {suggestion}
                      <span>↗</span>
                    </button>
                  ))}

                </div>
              </div>
            )}

            {/* Conversation messages */}
            {messages.map((message, index) => (
              <div
                key={`${index}-${message.role}`}
                className={`ai-message-row ${
                  message.role === "user"
                    ? "user-message-row"
                    : "assistant-message-row"
                }`}
              >

                {message.role === "assistant" && (
                  <div className="ai-small-avatar">
                    SA
                  </div>
                )}

                <div
                  className={`ai-message ${
                    message.role === "user"
                      ? "user-message"
                      : "assistant-message"
                  }`}
                >

                  {message.role === "assistant" ? (
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        a: ({ node, ...props }) => (
                          <a
                            {...props}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        ),

                        table: ({ node, ...props }) => (
                          <div className="ai-markdown-table">
                            <table {...props} />
                          </div>
                        ),
                      }}
                    >
                      {String(message.content || "")}
                    </ReactMarkdown>
                  ) : (
                    message.content
                  )}

                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isLoading && (
              <div className="ai-message-row assistant-message-row">

                <div className="ai-small-avatar">
                  SA
                </div>

                <div className="ai-typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

              </div>
            )}

            {/* Error message */}
            {error && (
              <div className="ai-error" role="alert">
                {error}
              </div>
            )}

            <div ref={messagesEndRef}></div>

          </div>

          {/* Input footer */}
          <footer className="ai-chat-footer">

            <div className="ai-footer-tools">

              <span>POWERED BY GROQ AI</span>

              <button
                className={
                  voiceEnabled ? "voice-active" : ""
                }
                onClick={() => {
                  setVoiceEnabled((previous) => {
                    const next = !previous;

                    if (
                      !next &&
                      "speechSynthesis" in window
                    ) {
                      window.speechSynthesis.cancel();
                    }

                    return next;
                  });
                }}
                title={
                  voiceEnabled
                    ? "Turn spoken responses off"
                    : "Turn spoken responses on"
                }
                aria-label="Toggle spoken responses"
              >
                {voiceEnabled ? "🔊" : "🔈"}
              </button>

            </div>

            <form
              className="ai-input-area"
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
            >

              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) =>
                  setInput(event.target.value)
                }
                placeholder="Ask me anything..."
                maxLength={2000}
                disabled={isLoading}
                aria-label="Message Swapnil AI"
              />

              <button
                type="button"
                className={`ai-voice-button ${
                  isListening ? "listening" : ""
                }`}
                onClick={toggleVoiceInput}
                disabled={isLoading}
                title="Voice input"
                aria-label="Start voice input"
              >
                {isListening ? "●" : "🎙"}
              </button>

              <button
                type="submit"
                className="ai-send-button"
                disabled={!input.trim() || isLoading}
                aria-label="Send message"
              >
                ↗
              </button>

            </form>

            <p className="ai-disclaimer">
              Swapnil AI can make mistakes.
              Verify important information.
            </p>

          </footer>
        </section>
      )}

    </div>
  );
}

export default SwapnilAI;
