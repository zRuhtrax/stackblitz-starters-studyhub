'use client';

import { useState } from 'react';

export default function FlashcardsPage() {
  const [decks] = useState([
    {
      name: 'Matemática',
      cards: ['Funções', 'PA', 'PG'],
    },
    {
      name: 'Química',
      cards: ['Ligações', 'Mol'],
    },
  ]);

  const [openDeck, setOpenDeck] = useState<string | null>(null);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Flashcards</h1>

      <div className="space-y-4">
        {decks.map((deck) => (
          <div
            key={deck.name}
            className="
            bg-zinc-900
            border
            border-zinc-800
            rounded-2xl
            p-4"
          >
            <button
              className="
              w-full
              text-left
              font-semibold"
              onClick={() =>
                setOpenDeck(openDeck === deck.name ? null : deck.name)
              }
            >
              {openDeck === deck.name ? '▼ ' : '▶ '}
              {deck.name}
            </button>

            {openDeck === deck.name && (
              <div className="mt-4 space-y-2">
                {deck.cards.map((card) => (
                  <div
                    key={card}
                    className="
                    bg-zinc-800
                    rounded-xl
                    p-3"
                  >
                    {card}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
