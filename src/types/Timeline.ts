import React from "react";

export type Timeline = {
  id: number;
  title: string | { from: string; to: string };
  content: React.ReactNode;
};
