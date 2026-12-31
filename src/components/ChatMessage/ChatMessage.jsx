import React from "react";

import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import ThumbDownAltIcon from "@mui/icons-material/ThumbDownAlt";

import botImage from "../../assets/bot.png";
import personImage from "../../assets/person.png";

import StarRating from "../StarRating/StarRating";

const ChatMessage = ({
  message,
  feedback,
  onThumbsUp,
  onThumbsDown,
  onRatingChange,
}) => {
  const isUser = message.sender === "user";

  const formatMessage = (text) => {
    const urlRegex = /(https?:\/\/[^\s,]+)/g;

    return text.split(urlRegex).map((part, index) => {
      if (/^https?:\/\//.test(part)) {
        return (
          <a key={index} href={part} target="_blank" rel="noopener noreferrer">
            {part}
          </a>
        );
      }

      return part;
    });
  };

  return (
    <div className={`message-card ${isUser ? "user-message" : "bot-message"}`}>
      <img
        src={isUser ? personImage : botImage}
        alt={isUser ? "User" : "AI assistant"}
        className="message-avatar"
      />

      <div className="message-content">
        <strong>{isUser ? "You" : "Product Recommendation AI"}</strong>

        <p>{formatMessage(message.text)}</p>

        <span className="message-time">{message.timestamp}</span>

        {!isUser && (
          <div className="response-feedback">
            <div className="feedback-buttons">
              <button
                type="button"
                className={`feedback-icon-button ${
                  feedback?.type === "positive" ? "active" : ""
                }`}
                onClick={() => onThumbsUp(message.id)}
                aria-label="Thumbs up"
                title="Helpful response"
              >
                <ThumbUpAltIcon fontSize="small" />
              </button>

              <button
                type="button"
                className={`feedback-icon-button ${
                  feedback?.type === "negative" ? "active" : ""
                }`}
                onClick={() => onThumbsDown(message.id)}
                aria-label="Thumbs down"
                title="Not helpful"
              >
                <ThumbDownAltIcon fontSize="small" />
              </button>
            </div>

            {feedback?.type === "positive" && (
              <div className="response-rating">
                <span>Rate this response:</span>

                <StarRating
                  rating={feedback.rating || 0}
                  onChange={(rating) => onRatingChange(message.id, rating)}
                />
              </div>
            )}

            {feedback?.type === "negative" && (
              <div className="negative-feedback-status">Feedback submitted</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
