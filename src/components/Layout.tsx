import React, { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <main className="grow max-w-6xl w-full mx-auto px-4 py-12 md:py-16">
      {children}
    </main>
  );
}