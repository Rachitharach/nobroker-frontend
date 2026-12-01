
import { useEffect, useState ,useRef } from "react";
import { Bot, Send, X } from "lucide-react";
import api from "../../api/axios";
import "./ChatAssistant.css";

const firstMessage = {
    role: "assistant",
    text: "Hi! I'm your NoBroker AI assistant. Tell me what property you're looking for. You can ask me to find properties, compare options, or answer property-related questions.",
};

// Identify the current logged-in user
const getChatIdentity = () => {
    const token = localStorage.getItem("token");

    if (!token) return "guest";

    try {
        const user = JSON.parse(localStorage.getItem("user") || "{}");

        const userId =
            user.phone ||
            user.mobile ||
            user._id ||
            user.id ||
            user.email;

        return userId ? `user-${userId}` : `user-${token}`;
    } catch {
        return `user-${token}`;
    }
};

function ChatAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [identity, setIdentity] = useState(getChatIdentity);
    const [messages, setMessages] = useState([firstMessage]);
    const [input, setInput] = useState("");
    const [isSearching, setIsSearching] = useState(false);

    const isLoggedIn = identity !== "guest";

    // Detect login/logout and account changes
    useEffect(() => {
        const checkUser = () => {
            setIdentity(getChatIdentity());
        };

        window.addEventListener("storage", checkUser);
        window.addEventListener("auth-change", checkUser);

        return () => {
            window.removeEventListener("storage", checkUser);
            window.removeEventListener("auth-change", checkUser);
        };
    }, []);

    const requestIdRef = useRef(0);

useEffect(() => {
    const resetChat = () => {
        // Invalidate any previous pending chatbot request
        requestIdRef.current += 1;

        setMessages([firstMessage]);
        setStep("intent");
        setFilters(null);
        setInput("");
        setIsSearching(false);
    };

    window.addEventListener("auth-change", resetChat);

    return () => {
        window.removeEventListener("auth-change", resetChat);
    };
}, []);

    // Clear the previous user's conversation when identity changes
    useEffect(() => {
        setMessages([firstMessage]);
        setInput("");
        setIsSearching(false);
    }, [identity]);

    const sendMessage = (event) => {
        event.preventDefault();

        const text = input.trim();

        if (!text || isSearching) return;

        const userMessage = {
            role: "user",
            text,
        };

        const history = messages.map((message) => ({
            role: message.role,
            content: message.text,
        }));

        setMessages((current) => [...current, userMessage]);
        setInput("");
        setIsSearching(true);

        api.post("/api/chat", {
            message: text,
            history,
        })
            .then((response) => {
                const data = response.data;

                setMessages((current) => [
                    ...current,
                    {
                        role: "assistant",
                        text: data.reply || "I couldn't generate a response.",
                        properties: data.properties || [],
                    },
                ]);
            })
            .catch((error) => {
                console.log("CHATBOT ERROR:", error);

                setMessages((current) => [
                    ...current,
                    {
                        role: "assistant",
                        text: "Sorry, I couldn't connect to the assistant. Please try again.",
                    },
                ]);
            })
            .finally(() => {
                setIsSearching(false);
            });
    };

    const startOver = () => {
        setMessages([firstMessage]);
        setInput("");
    };

    const formatPrice = (price) => {
        if (price === undefined || price === null) {
            return "Price on request";
        }

        return `₹${Number(price).toLocaleString("en-IN")}`;
    };

    return (
        <div className="chat-assistant">

            {!isOpen && (
                <button
                    className="chat-assistant__teaser"
                    type="button"
                    onClick={() => setIsOpen(true)}
                >
                    Need Help?
                </button>
            )}

            {isOpen && (
                <section
                    className="chat-assistant__panel"
                    aria-label="Property assistant chat"
                >
                    <header className="chat-assistant__header">
                        <div className="chat-assistant__identity">
                            <span className="chat-assistant__avatar">
                                <Bot size={20} />
                            </span>

                            <span>
                                <strong>NoBroker Assistant</strong>
                                <small>Powered by AI</small>
                            </span>
                        </div>

                        <button
                            className="chat-assistant__icon-button"
                            type="button"
                            aria-label="Close chat"
                            onClick={() => setIsOpen(false)}
                        >
                            <X size={20} />
                        </button>
                    </header>

                    <div
                        className="chat-assistant__messages"
                        aria-live="polite"
                    >
                        {messages.map((message, index) => (
                            <div
                                className={`chat-assistant__message chat-assistant__message--${message.role}`}
                                key={index}
                            >
                                <p>{message.text}</p>

                                {message.properties?.length > 0 && (
                                    <div className="chat-assistant__properties">
                                        {message.properties.map((property) => {
                                            const propertyName = [
                                                property.bhkType,
                                                property.propertyType ||
                                                    property.apartmentType ||
                                                    property.commercialType ||
                                                    property.type ||
                                                    "Property",
                                            ]
                                                .filter(Boolean)
                                                .join(" ");

                                            return (
                                                <div
                                                    className="chat-assistant__property-card"
                                                    key={property._id}
                                                >
                                                    <div className="chat-assistant__property-details">
                                                        <strong>
                                                            {propertyName}
                                                        </strong>

                                                        <span>
                                                            {[
                                                                property.location ||
                                                                    property.locality,
                                                                property.city,
                                                            ]
                                                                .filter(Boolean)
                                                                .join(", ")}
                                                        </span>

                                                        {isLoggedIn && (
                                                            <strong className="chat-assistant__property-price">
                                                                {formatPrice(property.price)}
                                                            </strong>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        ))}

                        {isSearching && (
                            <div className="chat-assistant__message chat-assistant__message--assistant">
                                <p>...</p>
                            </div>
                        )}
                    </div>

                    <form
                        className="chat-assistant__form"
                        onSubmit={sendMessage}
                    >
                        <input
                            value={input}
                            onChange={(event) => setInput(event.target.value)}
                            placeholder="Type your message..."
                            aria-label="Type your message"
                            disabled={isSearching}
                        />

                        <button
                            type="submit"
                            aria-label="Send message"
                            disabled={!input.trim() || isSearching}
                        >
                            <Send size={18} />
                        </button>
                    </form>

                    <button
                        type="button"
                        className="chat-assistant__restart"
                        onClick={startOver}
                        disabled={isSearching}
                    >
                        Start new conversation
                    </button>
                </section>
            )}

            <button
                className="chat-assistant__launcher"
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                aria-label={
                    isOpen
                        ? "Close property assistant"
                        : "Open property assistant"
                }
            >
                {isOpen ? (
                    <X size={22} />
                ) : (
                    <img
                        src="https://assets.nobroker.in/nb-new/public/Common/chatLightBg.svg"
                        alt="Need help?"
                        className="chat-assistant__image"
                    />
                )}
            </button>
        </div>
    );
}

export default ChatAssistant;
