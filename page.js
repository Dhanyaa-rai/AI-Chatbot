
"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    console.log("component mounted");
  }, []);

  return (
    <div style={{ color: "green" }}>
      <h1>Learning useEffect in Next.js</h1>
    </div>
  );
}
