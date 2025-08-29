import React from "react";

const Selector = ({ setSelector, initial }) => {
  return (
    <div className="selector-box">
      <input
        type="text"
        placeholder="Enter CSS selector (e.g. h1, .title)"
        defaultValue={initial}
        onChange={(e) => setSelector(e.target.value)}
      />
    </div>
  );
};

export default Selector;
