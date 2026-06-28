import React from "react";
import Navbar from "./Navbar";

export function Layout({ children }) {
  return (
    <div className="min-h-screen min-h-[100dvh] bg-[var(--color-bg)] flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1 w-full max-w-[860px] mx-auto px-6 py-8 min-w-0">
        {children}
      </main>
    </div>
  );
}

export default Layout;
