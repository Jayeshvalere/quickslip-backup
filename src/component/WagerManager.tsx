import React from "react";
import { useWagerData } from "@services/hooks";

// This component only manages wager data globally
export const WagerManager = () => {
  useWagerData(); // This will handle all API calls
  return null; // This component doesn't render anything
};
