"use client";

import React from "react";

export default function BackgroundElements() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none">
      {/* Primary Blob */}
      <div
        className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full opacity-20 blur-[100px] animate-pulse"
        style={{
          background: 'radial-gradient(circle, var(--primary) 0%, transparent 70%)',
          animationDuration: '8s'
        }}
      />

      {/* Accent Blob */}
      <div
        className="absolute top-[20%] -right-[5%] w-[35%] h-[35%] rounded-full opacity-15 blur-[120px] animate-pulse"
        style={{
          background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)',
          animationDuration: '12s',
          animationDelay: '1s'
        }}
      />

      {/* Tertiary Blob */}
      <div
        className="absolute -bottom-[10%] left-[20%] w-[45%] h-[45%] rounded-full opacity-10 blur-[150px] animate-pulse"
        style={{
          background: 'radial-gradient(circle, var(--primary-light) 0%, transparent 70%)',
          animationDuration: '10s',
          animationDelay: '2s'
        }}
      />

      {/* Subtle Mesh Grid */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: `linear-gradient(var(--border-color) 1px, transparent 1px), linear-gradient(90deg, var(--border-color) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
    </div>
  );
}
