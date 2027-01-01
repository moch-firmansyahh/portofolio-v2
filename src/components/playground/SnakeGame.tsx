"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Trophy, RotateCcw, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Skull } from "lucide-react";

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";
interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 16;
const TICK_INTERVAL = 110; // ms per tick
const INITIAL_SNAKE: Point[] = [
  { x: 8, y: 8 },
  { x: 8, y: 9 },
  { x: 8, y: 10 },
];

function isOppositeDirection(d1: Direction, d2: Direction): boolean {
  return (
    (d1 === "UP" && d2 === "DOWN") ||
    (d1 === "DOWN" && d2 === "UP") ||
    (d1 === "LEFT" && d2 === "RIGHT") ||
    (d1 === "RIGHT" && d2 === "LEFT")
  );
}

function getRandomEmptyCell(occupied: Point[]): Point | null {
  const occupiedSet = new Set(occupied.map((seg) => `${seg.x},${seg.y}`));
  const emptyCells: Point[] = [];
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      if (!occupiedSet.has(`${x},${y}`)) {
        emptyCells.push({ x, y });
      }
    }
  }
  if (emptyCells.length === 0) return null;
  return emptyCells[Math.floor(Math.random() * emptyCells.length)];
}

export default function SnakeGame() {
  const { t } = useLanguage();

  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>("UP");
  const [food, setFood] = useState<Point>({ x: 8, y: 4 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  // Refs synced with game state so interval ticks compute next state cleanly without StrictMode double-updates
  const snakeRef = useRef<Point[]>(INITIAL_SNAKE);
  const foodRef = useRef<Point>({ x: 8, y: 4 });
  const scoreRef = useRef(0);
  const highScoreRef = useRef(0);
  const directionQueueRef = useRef<Direction[]>([]);
  const currentDirectionRef = useRef<Direction>("UP");
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const queueDirection = useCallback((newDir: Direction) => {
    const lastDir =
      directionQueueRef.current.length > 0
        ? directionQueueRef.current[directionQueueRef.current.length - 1]
        : currentDirectionRef.current;

    if (newDir !== lastDir && !isOppositeDirection(newDir, lastDir)) {
      if (directionQueueRef.current.length < 3) {
        directionQueueRef.current.push(newDir);
      }
    }
  }, []);

  const spawnFood = useCallback((currentSnake: Point[]): boolean => {
    const nextFood = getRandomEmptyCell(currentSnake);
    if (!nextFood) {
      return false;
    }
    foodRef.current = nextFood;
    setFood(nextFood);
    return true;
  }, []);

  const startGame = useCallback(() => {
    snakeRef.current = INITIAL_SNAKE;
    scoreRef.current = 0;
    setSnake(INITIAL_SNAKE);
    setDirection("UP");
    currentDirectionRef.current = "UP";
    directionQueueRef.current = [];
    setScore(0);
    setIsGameOver(false);
    setIsPlaying(true);
    spawnFood(INITIAL_SNAKE);
  }, [spawnFood]);

  // Keyboard navigation listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["ArrowUp", "KeyW"].includes(e.code)) {
        e.preventDefault();
        queueDirection("UP");
      } else if (["ArrowDown", "KeyS"].includes(e.code)) {
        e.preventDefault();
        queueDirection("DOWN");
      } else if (["ArrowLeft", "KeyA"].includes(e.code)) {
        e.preventDefault();
        queueDirection("LEFT");
      } else if (["ArrowRight", "KeyD"].includes(e.code)) {
        e.preventDefault();
        queueDirection("RIGHT");
      } else if (e.code === "Space") {
        e.preventDefault();
        if (!isPlaying || isGameOver) startGame();
        else setIsPlaying((p) => !p);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPlaying, isGameOver, queueDirection, startGame]);

  // Main game loop (side-effect-free state updates)
  useEffect(() => {
    if (!isPlaying || isGameOver) {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
      return;
    }

    gameLoopRef.current = setInterval(() => {
      if (directionQueueRef.current.length > 0) {
        const nextDir = directionQueueRef.current.shift()!;
        currentDirectionRef.current = nextDir;
        setDirection(nextDir);
      }

      const activeDir = currentDirectionRef.current;
      const currentSnake = snakeRef.current;
      const currentFood = foodRef.current;

      const head = { ...currentSnake[0] };
      if (activeDir === "UP") head.y -= 1;
      if (activeDir === "DOWN") head.y += 1;
      if (activeDir === "LEFT") head.x -= 1;
      if (activeDir === "RIGHT") head.x += 1;

      // Wall collision check
      if (
        head.x < 0 ||
        head.x >= GRID_SIZE ||
        head.y < 0 ||
        head.y >= GRID_SIZE
      ) {
        setIsGameOver(true);
        setIsPlaying(false);
        return;
      }

      const willEat = head.x === currentFood.x && head.y === currentFood.y;
      const collisionBody = willEat ? currentSnake : currentSnake.slice(0, -1);

      // Self collision check (allows moving into the tail cell that is being vacated)
      if (collisionBody.some((seg) => seg.x === head.x && seg.y === head.y)) {
        setIsGameOver(true);
        setIsPlaying(false);
        return;
      }

      const newSnake = willEat
        ? [head, ...currentSnake]
        : [head, ...currentSnake.slice(0, -1)];

      snakeRef.current = newSnake;
      setSnake(newSnake);

      if (willEat) {
        const nextScore = scoreRef.current + 10;
        scoreRef.current = nextScore;
        setScore(nextScore);
        if (nextScore > highScoreRef.current) {
          highScoreRef.current = nextScore;
          setHighScore(nextScore);
        }
        const placed = spawnFood(newSnake);
        if (!placed) {
          setIsGameOver(true);
          setIsPlaying(false);
        }
      }
    }, TICK_INTERVAL);

    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [isPlaying, isGameOver, spawnFood]);

  return (
    <div className="relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-neutral-200 mb-6">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 block mb-1">
            {t("Classic grid arcade", "Arcade grid klasik")}
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-[#111212] tracking-tight">
            {t("Retro Snake", "Game Ular Klasik")}
          </h3>
        </div>

        {/* Score & Controls */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-semibold select-none">
          <div className="px-3 py-1.5 bg-[#F8F9FA] text-[#111212]">
            {t("Score:", "Skor:")} {score}
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#A1DFC5]/40 text-[#0D4834]">
            <Trophy className="w-3.5 h-3.5" />
            <span>{t("Best:", "Rekor:")} {highScore}</span>
          </div>
          <button
            type="button"
            onClick={startGame}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#111212] hover:bg-[#00C2FF] hover:text-[#111212] text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isGameOver ? t("Play Again", "Main Lagi") : t("Reset", "Reset")}</span>
          </button>
        </div>
      </div>

      {/* Game Grid Board */}
      <div className="relative w-full max-w-md mx-auto aspect-square bg-[#F8F9FA] border border-neutral-200 p-2 select-none overflow-hidden">
        {/* Subtle blueprint grid pattern */}
        <div
          className="absolute inset-0 opacity-60 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(#E2E8F0 1px, transparent 1px), linear-gradient(90deg, #E2E8F0 1px, transparent 1px)",
            backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`,
          }}
        />

        {/* Food item */}
        <div
          style={{
            left: `${(food.x / GRID_SIZE) * 100}%`,
            top: `${(food.y / GRID_SIZE) * 100}%`,
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
          }}
          className="absolute flex items-center justify-center p-0.5 z-20 pointer-events-none"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
            className="w-3 h-3 sm:w-3.5 sm:h-3.5 bg-[#E11D5A] rounded-full"
          />
        </div>

        {/* Snake Body Segments */}
        {snake.map((seg, idx) => {
          const isHead = idx === 0;

          return (
            <div
              key={idx}
              style={{
                left: `${(seg.x / GRID_SIZE) * 100}%`,
                top: `${(seg.y / GRID_SIZE) * 100}%`,
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,
                transition: "left 100ms linear, top 100ms linear",
              }}
              className="absolute p-0.5 z-10 pointer-events-none"
            >
              <div
                className={`w-full h-full ${
                  isHead ? "bg-[#111212] rounded-sm" : "bg-[#00C2FF] rounded-xs"
                } flex items-center justify-center relative overflow-hidden`}
              >
                {isHead && (
                  <div
                    className={`flex gap-1 ${
                      direction === "UP"
                        ? "flex-row -translate-y-0.5"
                        : direction === "DOWN"
                        ? "flex-row translate-y-0.5"
                        : direction === "LEFT"
                        ? "flex-col -translate-x-0.5"
                        : "flex-col translate-x-0.5"
                    }`}
                  >
                    <div className="w-1.5 h-1.5 bg-[#FEF08A] rounded-full" />
                    <div className="w-1.5 h-1.5 bg-[#FEF08A] rounded-full" />
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Idle Start Prompt */}
        {!isPlaying && !isGameOver && (
          <div className="absolute inset-0 bg-white/75 backdrop-blur-[2px] flex flex-col items-center justify-center z-30">
            <motion.button
              type="button"
              onClick={startGame}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="px-6 py-3 bg-[#111212] hover:bg-[#00C2FF] hover:text-[#111212] text-white font-mono text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              {t("Start Game", "Mulai Main")}
            </motion.button>
            <p className="font-mono text-xs text-neutral-600 mt-3">
              {t("Use Arrow keys or WASD", "Gunakan tombol Panah atau WASD")}
            </p>
          </div>
        )}

        {/* Game Over Screen */}
        <AnimatePresence>
          {isGameOver && (
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-white/80 backdrop-blur-[2px] flex flex-col items-center justify-center z-30 p-4"
            >
              <div className="bg-white border-2 border-[#E11D5A] p-6 text-center shadow-lg space-y-2">
                <Skull className="w-8 h-8 text-[#E11D5A] mx-auto stroke-[2]" />
                <h4 className="font-sans text-base font-bold text-[#111212]">
                  {t("Game Over", "Permainan Selesai")}
                </h4>
                <p className="font-mono text-xs text-neutral-600 pb-2">
                  {t("Final score:", "Skor akhir:")} {score}
                </p>
                <button
                  type="button"
                  onClick={startGame}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#111212] hover:bg-[#00C2FF] hover:text-[#111212] text-white font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t("Play Again", "Main Lagi")}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Touch D-Pad Controls */}
      <div className="mt-6 flex flex-col items-center select-none">
        <span className="font-mono text-[11px] text-neutral-500 mb-2 uppercase tracking-wider">
          {t("Touch Controls", "Kontrol Sentuh")}
        </span>
        <div className="grid grid-cols-3 gap-1.5 w-36">
          <div />
          <button
            type="button"
            onClick={() => queueDirection("UP")}
            className="p-3 bg-[#EDEDED] active:bg-[#00C2FF] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <div />
          <button
            type="button"
            onClick={() => queueDirection("LEFT")}
            className="p-3 bg-[#EDEDED] active:bg-[#00C2FF] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (!isPlaying) startGame();
              else setIsPlaying((p) => !p);
            }}
            className="p-3 bg-[#FBE5A2] active:bg-[#EAB308] flex items-center justify-center font-mono text-[10px] font-bold transition-colors cursor-pointer"
          >
            {isPlaying ? t("PAUSE", "JEDA") : t("GO", "MULAI")}
          </button>
          <button
            type="button"
            onClick={() => queueDirection("RIGHT")}
            className="p-3 bg-[#EDEDED] active:bg-[#00C2FF] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
          <div />
          <button
            type="button"
            onClick={() => queueDirection("DOWN")}
            className="p-3 bg-[#EDEDED] active:bg-[#00C2FF] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowDown className="w-4 h-4" />
          </button>
          <div />
        </div>
      </div>
    </div>
  );
}