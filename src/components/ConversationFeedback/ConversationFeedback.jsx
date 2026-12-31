import React, { useState } from "react";

import StarRating from "../StarRating/StarRating";

const ConversationFeedback = ({ onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (rating === 0) return;

    onSubmit({
      rating,
      subjectiveFeedback: feedback.trim(),
    });

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="conversation-feedback submitted">
        <h3>Thank you for your feedback!</h3>
        <p>Your review has been saved successfully.</p>
      </div>
    );
  }

  return (
    <div className="conversation-feedback">
      <h3>Rate your conversation</h3>

      <p>How was your experience with Product Recommendation AI?</p>

      <form onSubmit={handleSubmit}>
        <div className="overall-rating">
          <span>Overall Rating:</span>

          <StarRating rating={rating} onChange={setRating} />
        </div>

        <label htmlFor="conversation-feedback">Share your feedback</label>

        <textarea
          id="conversation-feedback"
          value={feedback}
          onChange={(event) => setFeedback(event.target.value)}
          placeholder="Tell us about your experience..."
          rows={3}
        />

        <button
          type="submit"
          className="submit-conversation-feedback"
          disabled={rating === 0}
        >
          Submit Feedback
        </button>
      </form>
    </div>
  );
};

export default ConversationFeedback;
