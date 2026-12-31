import React, { useEffect, useState } from "react";

import Header from "../components/Header/Header";
import Sidebar from "../components/Sidebar/Sidebar";
import QuickSuggestions from "../components/QuickSuggestions/QuickSuggestions";
import ChatMessage from "../components/ChatMessage/ChatMessage";
import FeedbackModal from "../components/FeedbackModal/FeedbackModal";
import ConversationFeedback from "../components/ConversationFeedback/ConversationFeedback";

import botImage from "../assets/bot.png";

import {
  FALLBACK_RESPONSE,
  getProduct,
  getBudgetRecommendation,
} from "../utils/chatLogic";

import { saveConversation } from "../utils/conversationStorage";

const RESPONSE_FEEDBACK_KEY = "product-ai-response-feedback";

const createConversationId = () => {
  return `conversation-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
};

const ChatPage = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const [selectedProduct, setSelectedProduct] = useState("");
  const [conversationStage, setConversationStage] = useState("product");

  const [conversationId, setConversationId] = useState(createConversationId);

  const [conversationCreatedAt, setConversationCreatedAt] = useState(
    new Date().toISOString()
  );

  const [responseFeedback, setResponseFeedback] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(RESPONSE_FEEDBACK_KEY) || "{}");
    } catch {
      return {};
    }
  });

  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [selectedFeedbackMessage, setSelectedFeedbackMessage] = useState(null);

  const [overallRating, setOverallRating] = useState(null);
  const [subjectiveFeedback, setSubjectiveFeedback] = useState("");

  const [overallFeedbackSubmitted, setOverallFeedbackSubmitted] =
    useState(false);

  useEffect(() => {
    localStorage.setItem(
      RESPONSE_FEEDBACK_KEY,
      JSON.stringify(responseFeedback)
    );
  }, [responseFeedback]);

  const addMessage = (sender, text) => {
    const newMessage = {
      id: `${Date.now()}-${Math.random()}`,
      sender,
      text,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((previous) => [...previous, newMessage]);
  };

  const handleUserMessage = (query) => {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) return;

    addMessage("user", trimmedQuery);

    if (conversationStage === "product" || conversationStage === "completed") {
      const product = getProduct(trimmedQuery);

      if (product) {
        setSelectedProduct(product.question);
        setConversationStage("budget");
        setOverallRating(null);
        setSubjectiveFeedback("");
        setOverallFeedbackSubmitted(false);

        addMessage("bot", product.response);
      } else {
        addMessage("bot", FALLBACK_RESPONSE);
      }

      return;
    }

    if (conversationStage === "budget") {
      const recommendation = getBudgetRecommendation(
        selectedProduct,
        trimmedQuery
      );

      if (recommendation) {
        recommendation.response.forEach((response) => {
          addMessage("bot", response);
        });

        setConversationStage("completed");
      } else {
        addMessage("bot", FALLBACK_RESPONSE);
      }
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const submitter = event.nativeEvent.submitter;

    if (submitter?.name === "save") {
      handleSaveConversation();
      return;
    }

    handleUserMessage(input);
    setInput("");
  };

  const handleProductSelect = (product) => {
    handleUserMessage(product);
  };

  // Build the complete conversation object.
  const buildConversation = (
    rating = overallRating,
    comment = subjectiveFeedback
  ) => {
    const messageIds = new Set(messages.map((message) => String(message.id)));

    const conversationFeedback = {};

    Object.entries(responseFeedback).forEach(([id, feedback]) => {
      if (messageIds.has(String(id))) {
        conversationFeedback[id] = feedback;
      }
    });

    return {
      id: conversationId,
      messages: messages,
      feedback: conversationFeedback,
      createdAt: conversationCreatedAt,
      updatedAt: new Date().toISOString(),
      rating: rating,
      subjectiveFeedback: comment,
    };
  };

  // Save conversation.
  const handleSaveConversation = () => {
    if (messages.length === 0) return;

    const saved = saveConversation(buildConversation());

    if (!saved) {
      window.alert("Unable to save conversation. Please try again.");
    }
  };

  // Save overall conversation feedback.
  const handleOverallFeedback = ({ rating, subjectiveFeedback }) => {
    setOverallRating(rating);
    setSubjectiveFeedback(subjectiveFeedback);

    const conversation = buildConversation(rating, subjectiveFeedback);

    const saved = saveConversation(conversation);

    if (!saved) {
      window.alert("Unable to save feedback. Please try again.");
      return;
    }

    setOverallFeedbackSubmitted(true);
  };

  // Start a new conversation.
  const handleNewChat = () => {
    if (messages.length > 0) {
      handleSaveConversation();
    }

    setMessages([]);
    setInput("");
    setSelectedProduct("");
    setConversationStage("product");

    setConversationId(createConversationId());
    setConversationCreatedAt(new Date().toISOString());

    setOverallRating(null);
    setSubjectiveFeedback("");
    setOverallFeedbackSubmitted(false);

    setFeedbackModalOpen(false);
    setSelectedFeedbackMessage(null);
  };

  const handleThumbsUp = (messageId) => {
    setResponseFeedback((previous) => ({
      ...previous,
      [messageId]: {
        type: "positive",
        rating:
          previous[messageId]?.type === "positive"
            ? previous[messageId].rating || 0
            : 0,
      },
    }));
  };

  const handleThumbsDown = (messageId) => {
    setSelectedFeedbackMessage(messageId);
    setFeedbackModalOpen(true);
  };

  const handleRatingChange = (messageId, rating) => {
    setResponseFeedback((previous) => ({
      ...previous,
      [messageId]: {
        type: "positive",
        rating,
      },
    }));
  };

  const handleAdditionalFeedback = (comment) => {
    if (!selectedFeedbackMessage) return;

    setResponseFeedback((previous) => ({
      ...previous,
      [selectedFeedbackMessage]: {
        type: "negative",
        comment,
      },
    }));

    setFeedbackModalOpen(false);
    setSelectedFeedbackMessage(null);
  };

  const handleCloseFeedbackModal = () => {
    setFeedbackModalOpen(false);
    setSelectedFeedbackMessage(null);
  };

  return (
    <div className="chat-layout">
      <Sidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onNewChat={handleNewChat}
      />

      <main className="main-content">
        <Header onMenuClick={() => setMobileOpen(true)} />

        <section className="chat-workspace">
          {messages.length === 0 && (
            <div className="welcome-section">
              <h2>Hi, Please tell me what you want?</h2>

              <img
                src={botImage}
                alt="AI Chatbot"
                className="welcome-bot-image"
              />
            </div>
          )}

          {messages.length === 0 && (
            <QuickSuggestions onSelect={handleProductSelect} />
          )}

          <div className="chat-messages">
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                message={message}
                feedback={responseFeedback[message.id]}
                onThumbsUp={handleThumbsUp}
                onThumbsDown={handleThumbsDown}
                onRatingChange={handleRatingChange}
              />
            ))}

            {conversationStage === "completed" && (
              <ConversationFeedback
                key={conversationId}
                onSubmit={handleOverallFeedback}
              />
            )}

            {overallFeedbackSubmitted && (
              <p className="feedback-success-message">
                Thank you! Your conversation feedback has been saved.
              </p>
            )}
          </div>

          <form className="chat-input-form" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={
                messages.length === 0
                  ? "Please tell me about your query!"
                  : "Anything Else?"
              }
              aria-label="Enter your product query"
            />

            <button type="submit" name="ask" className="ask-button">
              Ask
            </button>

            <button
              type="button"
              name="save"
              className="save-button"
              onClick={handleSaveConversation}
            >
              Save
            </button>
          </form>
        </section>
      </main>

      <FeedbackModal
        open={feedbackModalOpen}
        onClose={handleCloseFeedbackModal}
        onSubmit={handleAdditionalFeedback}
      />
    </div>
  );
};

export default ChatPage;
