'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useEffect, useState } from 'react';

interface Bookmark {
  link: string;
}

export default function Home() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [newLink, setNewLink] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const fetchBookmarks = async () => {
    const response = await fetch('/api/bookmarks');
    const data = await response.json();
    setBookmarks(data);
  };

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const addBookmark = async () => {
    if (!newLink) return;
    setIsAdding(true);
    await fetch('/api/bookmarks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ link: newLink }),
    });
    setNewLink('');
    await fetchBookmarks();
    setIsAdding(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-6 py-16">
        {/* Header */}
        <header className="mb-10">
          <h1 className="text-2xl font-semibold text-zinc-900 tracking-tight">
            DEV Bookmarks
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            Save and organize your links
          </p>
        </header>

        {/* Add bookmark form */}
        <div className="flex gap-2 mb-8">
          <Input
            placeholder="https://"
            value={newLink}
            onChange={(e) => setNewLink(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addBookmark()}
            className="flex-1 h-10 px-3 bg-zinc-50 border-zinc-200 rounded-lg text-sm font-mono placeholder:text-zinc-400 focus:bg-white focus:border-zinc-300 focus:ring-1 focus:ring-zinc-200 transition-colors"
          />
          <Button
            onClick={addBookmark}
            disabled={isAdding || !newLink}
            className="h-10 px-4 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-40">
            {isAdding ? 'Adding...' : 'Add'}
          </Button>
        </div>

        {/* Bookmarks list */}
        <div className="border border-zinc-200 rounded-lg overflow-hidden">
          {bookmarks.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <div className="text-zinc-300 text-2xl mb-2">○</div>
              <p className="text-sm text-zinc-400">No bookmarks yet</p>
            </div>
          ) : (
            <ul className="divide-y divide-zinc-100">
              {bookmarks.map((bookmark, index) => (
                <li key={index}>
                  <a
                    href={bookmark.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between px-4 py-3 hover:bg-zinc-50 transition-colors">
                    <span className="text-sm font-mono text-zinc-600 truncate pr-4">
                      {bookmark.link}
                    </span>
                    <span className="text-zinc-300 group-hover:text-zinc-400 transition-colors shrink-0">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M6.5 3.5L11 8L6.5 12.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer count */}
        {bookmarks.length > 0 && (
          <p className="mt-4 text-xs text-zinc-400 text-right">
            {bookmarks.length} {bookmarks.length === 1 ? 'link' : 'links'}
          </p>
        )}
      </div>
    </div>
  );
}
