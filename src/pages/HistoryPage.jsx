import React, { useEffect, useMemo, useState } from "react";

import { useNavigate } from "react-router-dom";

import Header from "../components/Header/Header";
import Sidebar from "../components/Sidebar/Sidebar";

import { getSavedConversations } from "../utils/conversationStorage";

const HistoryPage = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [conversations, setConversations] = useState([]);
  const [selectedRating, setSelectedRating] = useState("all");

  const navigate = useNavigate();

  useEffect(() => {
    setConversations(getSavedConversations());
  }, []);

  // Filter using the overall conversation rating.
  const filteredConversations = useMemo(() => {
    if (selectedRating === "all") {
      return conversations;
    }

    const rating = Number(selectedRating);

    return conversations.filter((conversation) => {
      return Number(conversation.rating) === rating;
    });
  }, [conversations, selectedRating]);

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleString([], {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const renderIndividualFeedback = (feedback) => {
    if (!feedback) return null;

    if (feedback.type === "positive") {
      return (
        <span className="history-feedback positive">
          👍 Helpful
          {feedback.rating ? ` · ${feedback.rating}/5 stars` : ""}
        </span>
      );
    }

    if (feedback.type === "negative") {
      return (
        <div className="history-feedback negative">
          <span>👎 Not helpful</span>

          {feedback.comment && <p>{feedback.comment}</p>}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="chat-layout">
      <Sidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onNewChat={() => navigate("/")}
      />

      <main className="main-content">
        <Header onMenuClick={() => setMobileOpen(true)} />

        <section className="history-workspace">
          <h2 className="history-title">Previous Suggestions</h2>

          <div className="history-filter">
            <label htmlFor="rating-filter">Filter by rating</label>

            <select
              id="rating-filter"
              value={selectedRating}
              onChange={(event) => setSelectedRating(event.target.value)}
            >
              <option value="all">All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>

          {filteredConversations.length === 0 ? (
            <div className="history-empty">
              <h3>No conversations found</h3>

              <p>
                {conversations.length === 0
                  ? "Your saved conversations will appear here."
                  : "No conversations match the selected rating."}
              </p>
            </div>
          ) : (
            <div className="history-list">
              {filteredConversations.map((conversation) => (
                <article className="history-conversation" key={conversation.id}>
                  <div className="history-conversation-header">
                    <strong>Conversation</strong>

                    <span>{formatDate(conversation.createdAt)}</span>
                  </div>

                  <div className="history-messages">
                    {conversation.messages.map((message) => {
                      const feedback = conversation.feedback?.[message.id];

                      return (
                        <div
                          key={message.id}
                          className={`history-message ${
                            message.sender === "user"
                              ? "history-user-message"
                              : "history-bot-message"
                          }`}
                        >
                          <strong>
                            {message.sender === "user"
                              ? "You"
                              : "Product Recommendation AI"}
                          </strong>

                          <p>{message.text}</p>

                          <span className="history-message-time">
                            {message.timestamp}
                          </span>

                          {message.sender === "bot" &&
                            renderIndividualFeedback(feedback)}
                        </div>
                      );
                    })}
                  </div>

                  <div className="history-overall-feedback">
                    <strong>Overall Rating:</strong>

                    <span>
                      {Number(conversation.rating) >= 1 &&
                      Number(conversation.rating) <= 5
                        ? `⭐ ${conversation.rating}/5`
                        : "Not rated"}
                    </span>

                    {conversation.subjectiveFeedback && (
                      <p>{conversation.subjectiveFeedback}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default HistoryPage;
