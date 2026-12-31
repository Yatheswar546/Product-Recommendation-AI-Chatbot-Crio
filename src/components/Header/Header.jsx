import React from "react";
import { IconButton, Tooltip } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

import { useTheme } from "../../context/ThemeContext";

const Header = ({ onMenuClick }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="app-header">
      <IconButton
        className="mobile-menu-button"
        onClick={onMenuClick}
        aria-label="Open navigation menu"
      >
        <MenuIcon />
      </IconButton>

      <h1>Product Recommendation AI</h1>

      <div className="header-actions">
        <span className="theme-label">
          {theme === "light" ? "Light" : "Dark"}
        </span>

        <Tooltip title="Toggle theme">
          <IconButton
            onClick={toggleTheme}
            aria-label="Toggle dark and light mode"
            className="theme-toggle"
          >
            {theme === "light" ? <DarkModeIcon /> : <LightModeIcon />}
          </IconButton>
        </Tooltip>
      </div>
    </header>
  );
};

export default Header;
