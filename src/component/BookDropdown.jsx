import React from "react";

export default function BookDropdown({ books, selectedTitle,onSelectTitle  }) {
  return (
    <div className="mb-3">
      <label htmlFor="bookDropdown" className="form-label">
        Select Book Title
      </label>
      <select
        id="bookDropdown"
        className="form-select"
        value={selectedTitle}
        onChange={(e) => onSelectTitle(e.target.value)}
      >
        <option value="">-- Select a title --</option>
        {books.map((b) => (
          <option key={b.id} value={b.title}>
            {b.title}
          </option>
        ))}
      </select>

      {selectedTitle && (
        <p className="mt-2">
          You selected: <strong>{selectedTitle}</strong>
        </p>
      )}
    </div>
  );
}
