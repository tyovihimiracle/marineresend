/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Hand } from 'lucide-react';

interface GreetingOption {
  id: string;
  language: string;
  word: string;
  subtitle: string;
}

const GREETINGS: GreetingOption[] = [
  {
    id: 'en',
    language: 'English',
    word: 'Hello.',
    subtitle: 'Glad you stopped by. Wishing you a calm and productive day ahead.',
  },
  {
    id: 'fr',
    language: 'French',
    word: 'Bonjour.',
    subtitle: 'Ravi de vous accueillir. Passez une belle journée.',
  },
  {
    id: 'es',
    language: 'Spanish',
    word: 'Hola.',
    subtitle: 'Qué gusto verte por aquí. Que tengas un excelente día.',
  },
  {
    id: 'ja',
    language: 'Japanese',
    word: 'こんにちは。',
    subtitle: 'ようこそ。穏やかで心地よい一日になりますように。',
  },
];

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function App() {
  const [selectedId, setSelectedId] = useState<string>('en');
  const [saidHelloCount, setSaidHelloCount] = useState<number>(0);

  const activeGreeting =
    GREETINGS.find((item) => item.id === selectedId) ?? GREETINGS[0];
  const timeGreeting = getTimeGreeting();

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-neutral-900 flex flex-col justify-between px-6 py-8 sm:px-12 sm:py-10">
      <header className="w-full max-w-4xl mx-auto flex items-center justify-between gap-8 pb-6 border-b border-neutral-200">
        <span className="font-display text-lg font-semibold tracking-tight text-neutral-900 whitespace-nowrap shrink-0">
          Hello
        </span>
        <span className="text-sm text-neutral-500 whitespace-nowrap shrink-0">
          {timeGreeting}
        </span>
      </header>

      <main className="w-full max-w-4xl mx-auto my-auto py-16 sm:py-24">
        <div className="max-w-2xl">
          <div
            role="tablist"
            aria-label="Greeting language"
            className="inline-flex items-center gap-1 p-1 mb-10 bg-neutral-100 border border-neutral-200 rounded-lg"
          >
            {GREETINGS.map((item) => {
              const isActive = item.id === activeGreeting.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedId(item.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    isActive
                      ? 'bg-white text-neutral-900 shadow-xs'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  {item.language}
                </button>
              );
            })}
          </div>

          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl font-semibold tracking-tight text-neutral-900 text-balance leading-[1.05]">
            {activeGreeting.word}
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-neutral-600 leading-relaxed max-w-xl">
            {activeGreeting.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setSaidHelloCount((c) => c + 1)}
              className="inline-flex items-center gap-2.5 px-5 py-3 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 active:scale-[0.99] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <Hand className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Say hello back</span>
            </button>

            {saidHelloCount > 0 && (
              <p
                aria-live="polite"
                className="text-sm text-neutral-600 tabular-nums"
              >
                {saidHelloCount === 1
                  ? 'Hello back to you!'
                  : `You waved hello ${saidHelloCount} times.`}
              </p>
            )}
          </div>
        </div>
      </main>

      <footer className="w-full max-w-4xl mx-auto pt-6 border-t border-neutral-200 flex items-center justify-between text-xs text-neutral-500">
        <span>Simple one-page greeting</span>
        <span className="tabular-nums">{new Date().getFullYear()}</span>
      </footer>
    </div>
  );
}
