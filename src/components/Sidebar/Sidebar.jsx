import React from "react";
import { Link } from "react-router-dom";
import CloseIcon from "@mui/icons-material/Close";

import newChatImage from "../../assets/newchat.png";

const Sidebar = ({ mobileOpen, onClose, onNewChat }) => {
  return (
    <>
      {mobileOpen && <div className="sidebar-overlay" onClick={onClose} />}

      <aside className={`app-sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="mobile-sidebar-header">
          <span>Navigation</span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <CloseIcon />
          </button>
        </div>

        <Link
          to="/"
          className="new-chat-button"
          onClick={(event) => {
            event.preventDefault();
            onNewChat();
            onClose();
          }}
        >
          <img src={newChatImage} alt="New chat" />
          <span>Want new suggestion?</span>
          <span className="new-chat-plus">+</span>
        </Link>

        <Link
          to="/history"
          className="previous-suggestions-button"
          onClick={onClose}
        >
          Previous Suggestions
        </Link>
      </aside>
    </>
  );
};

export default Sidebar;
