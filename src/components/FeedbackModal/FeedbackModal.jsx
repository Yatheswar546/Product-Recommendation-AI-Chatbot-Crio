import React, { useEffect, useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  IconButton,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import FeedbackIcon from "@mui/icons-material/Feedback";

const FeedbackModal = ({ open, onClose, onSubmit }) => {
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (open) {
      setFeedback("");
    }
  }, [open]);

  const handleSubmit = () => {
    if (!feedback.trim()) return;

    onSubmit(feedback.trim());
    setFeedback("");
  };

  const handleClose = () => {
    setFeedback("");
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      aria-labelledby="feedback-modal-title"
    >
      <DialogTitle id="feedback-modal-title" className="feedback-modal-title">
        <FeedbackIcon fontSize="small" />

        <span>Provide Additional Feedback</span>

        <IconButton
          onClick={handleClose}
          aria-label="Close feedback modal"
          className="feedback-close-button"
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <TextField
          multiline
          minRows={4}
          fullWidth
          value={feedback}
          onChange={(event) => setFeedback(event.target.value)}
          placeholder="Please tell us how we can improve..."
          inputProps={{
            "aria-label": "Additional feedback",
          }}
        />
      </DialogContent>

      <DialogActions className="feedback-modal-actions">
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={!feedback.trim()}
        >
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FeedbackModal;
