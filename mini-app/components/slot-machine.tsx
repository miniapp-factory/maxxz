"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Share } from "@/components/share";
import { url } from "@/lib/metadata";

const fruits = ["Apple", "Banana", "Cherry", "Lemon"] as const;
type Fruit = typeof fruits[number];

function randomFruit(): Fruit {
  return fruits[Math.floor(Math.random() * fruits.length)];
}

export function SlotMachine() {
  const [grid, setGrid] = useState<Fruit[][]>([
    [randomFruit(), randomFruit(), randomFruit()],
    [randomFruit(), randomFruit(), randomFruit()],
    [randomFruit(), randomFruit(), randomFruit()],
  ]);
  const [spinning, setSpinning] = useState(false);
  const [win, setWin] = useState<string | null>(null);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setWin(null);
    const interval = setInterval(() => {
      setGrid((prev) => [
        [randomFruit(), randomFruit(), randomFruit()],
        [randomFruit(), randomFruit(), randomFruit()],
        [randomFruit(), randomFruit(), randomFruit()],
      ]);
    }, 200);
    setTimeout(() => {
      clearInterval(interval);
      setSpinning(false);
      // Check win condition directly in render
    }, 2000);
  };

  // Determine win condition directly in render
  const hasRowWin = grid.some(
    (row) => row.every((fruit) => fruit === row[0])
  );
  const hasColWin = grid[0].every((_, colIdx) =>
    grid.every((row) => row[colIdx] === grid[0][colIdx])
  );
  const winMessage = hasRowWin || hasColWin ? "You win!" : null;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="grid grid-cols-3 gap-2">
        {grid.flat().map((fruit, idx) => (
          <div
            key={idx}
            className="flex items-center justify-center w-16 h-16 border rounded-md bg-white"
          >
            <img
              src={`/${fruit.toLowerCase()}.png`}
              alt={fruit}
              width={64}
              height={64}
            />
          </div>
        ))}
      </div>
      <Button onClick={spin} disabled={spinning}>
        {spinning ? "Spinning..." : "Spin"}
      </Button>
      {winMessage && (
        <div className="flex flex-col items-center gap-2">
          <span className="text-xl font-bold">{winMessage}</span>
          <Share text={`I just ${winMessage} in the Fruit Slot Machine! ${url}`} />
        </div>
      )}
    </div>
  );
}
