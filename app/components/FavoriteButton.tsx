"use client";
import { useState } from "react";

import React from "react";

function FavoriteButton() {
  const [isFavorited, setIsFavorited] = useState(false);
  return (
    <div>
      <button onClick={() => setIsFavorited(!isFavorited)}>
        {isFavorited ? "❤️" : "♡"}
      </button>
    </div>
  );
}

export default FavoriteButton;
