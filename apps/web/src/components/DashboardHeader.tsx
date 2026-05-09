import React from 'react';
import Link from 'next/link';

export const DashboardHeader: React.FC = () => {
  return (
    <header className="border-b border-border bg-card">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600" />
            <span className="font-bold text-lg">CortexOS</span>
          </Link>
          <nav className="flex gap-6">
            <Link href="/dashboard" className="text-sm font-medium hover:text-foreground/80">
              Dashboard
            </Link>
            <Link href="/workspace" className="text-sm font-medium hover:text-foreground/80">
              Workspace
            </Link>
            <Link href="/knowledge" className="text-sm font-medium hover:text-foreground/80">
              Knowledge
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-muted">
            Settings
          </button>
          <button className="rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground">
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
};
