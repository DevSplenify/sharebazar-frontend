"use client";

import React from "react";

interface PageHeaderProps {
  title: string;
  children?: React.ReactNode;
  className?: string;
}

export default function PageHeader({ title, children, className = "" }: PageHeaderProps) {
  return (
    <div className={`mb-4 shrink-0 ${className}`}>
      <h1 className="text-lg sm:text-xl font-bold text-gray-900">{title}</h1>
      {children}
    </div>
  );
}

