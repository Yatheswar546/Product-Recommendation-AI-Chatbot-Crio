import React from "react";
import StarIcon from "@mui/icons-material/Star";

const StarRating = ({ rating = 0, onChange, readOnly = false }) => {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className={`star-button ${star <= rating ? "selected" : ""}`}
          onClick={() => !readOnly && onChange(star)}
          disabled={readOnly}
          aria-label={`Rate ${star} out of 5`}
          aria-pressed={star === rating}
        >
          <StarIcon />
        </button>
      ))}
    </div>
  );
};

export default StarRating;
