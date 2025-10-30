import React, { useState } from "react";
import "./SearchModal.css";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";

/**
 * SearchModal Component
 * Displays a full-screen modal with a search input and close icons
 */
export default function SearchModal({ open, onClose, onSearch }) {
  const [query, setQuery] = useState("");

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      onSearch(query);
      onClose();
    }
  };

  // Return nothing if modal is closed
  if (!open) return null;

  return (
    <div className="search-modal-overlay" onClick={onClose}>
      <div
        className="search-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Outer Close Button (Top Right Outside the Box) */}
        <button className="search-modal-close" onClick={onClose}>
          <CloseIcon />
        </button>

        {/* Search Input Area */}
        <form className="search-modal-form" onSubmit={handleSubmit}>
          {/* Search Icon (Orange) */}
          <SearchIcon className="search-modal-icon" />

          {/* Text Input */}
          <input
            type="text"
            placeholder="Search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />

          {/* Inner Close Icon (Inside the Input Box) */}
          <button
            type="button"
            className="search-modal-inner-close"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </form>
      </div>
    </div>
  );
}
