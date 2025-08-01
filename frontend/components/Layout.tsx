import React from 'react';
import Link from 'next/link';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-gray-800 text-white">
        <div className="p-4 font-bold text-lg">Data Budget</div>
        <nav className="flex flex-col p-4 space-y-2">
          <Link href="/dashboard"><a>Dashboard</a></Link>
          <Link href="/orcamentacao"><a>Orçamentação</a></Link>
          <Link href="/upload"><a>Upload</a></Link>
        </nav>
      </aside>
      <main className="flex-1 bg-gray-100 p-6">{children}</main>
    </div>
  );
}
