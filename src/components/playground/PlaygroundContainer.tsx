"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import PlaygroundHeroSection from "./PlaygroundHeroSection";
import SnakeGame from "./SnakeGame";
import TicTacToeGame from "./TicTacToeGame";

type GameTab = "snake" | "tictactoe";

interface GameOption {
  key: GameTab;
  num: string;
  labelEn: string;
  labelId: string;
  frameColor: string;
  tagTextColor: string;
  artboardTagEn: string;
  artboardTagId: string;
}

const GAMES: GameOption[] = [
  {
    key: "snake",
    num: "01",
    labelEn: "Snake",
    labelId: "Ular",
    frameColor: "#00C2FF",
    tagTextColor: "#111212",
    artboardTagEn: "01 · SNAKE",
    artboardTagId: "01 · ULAR",
  },
  {
    key: "tictactoe",
    num: "02",
    labelEn: "Tic-Tac-Toe",
    labelId: "Tic-Tac-Toe",
    frameColor: "#E11D5A",
    tagTextColor: "#FFFFFF",
    artboardTagEn: "02 · TIC-TAC-TOE",
    artboardTagId: "02 · TIC-TAC-TOE",
  },
];

export default function PlaygroundContainer() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<GameTab>("snake");

  const activeGame = GAMES.find((g) => g.key === activeTab) || GAMES[0];

  return (
    <div className="flex flex-col w-full">
      {/* 1. Left-aligned Editorial Hero */}
      <PlaygroundHeroSection />

      {/* 2. Separated Filter Switcher + Unobstructed Figma Selection Frame */}
      <div className="max-w-5xl mx-auto px-6 sm:px-10 w-full mb-16 sm:mb-20">
        {/* Flat Editorial Switcher (matches /certificates & /experience) */}
        <div className="flex flex-wrap items-center gap-2 mb-7 select-none">
          {GAMES.map((game) => {
            const isActive = activeTab === game.key;

            return (
              <button
                key={game.key}
                type="button"
                onClick={() => setActiveTab(game.key)}
                className={`px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center gap-2.5 ${
                  isActive
                    ? "bg-[#111212] text-white"
                    : "bg-[#EDEDED] text-[#111212] hover:bg-neutral-200"
                }`}
              >
                <span
                  style={isActive ? { backgroundColor: game.frameColor } : undefined}
                  className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                    isActive ? "" : "bg-neutral-400"
                  }`}
                />
                <span>
                  {game.num} {t(game.labelEn, game.labelId)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Colored Figma Artboard Frame */}
        <div
          style={{ borderColor: activeGame.frameColor }}
          className="relative w-full bg-white border-2 p-5 pt-8 sm:p-8 sm:pt-10 md:p-10 shadow-sm transition-colors duration-300"
        >
          {/* 4 Figma Corner Handles */}
          <div
            style={{ borderColor: activeGame.frameColor }}
            className="w-2.5 h-2.5 bg-white border absolute -top-1.5 -left-1.5 z-20 pointer-events-none transition-colors duration-300"
          />
          <div
            style={{ borderColor: activeGame.frameColor }}
            className="w-2.5 h-2.5 bg-white border absolute -top-1.5 -right-1.5 z-20 pointer-events-none transition-colors duration-300"
          />
          <div
            style={{ borderColor: activeGame.frameColor }}
            className="w-2.5 h-2.5 bg-white border absolute -bottom-1.5 -left-1.5 z-20 pointer-events-none transition-colors duration-300"
          />
          <div
            style={{ borderColor: activeGame.frameColor }}
            className="w-2.5 h-2.5 bg-white border absolute -bottom-1.5 -right-1.5 z-20 pointer-events-none transition-colors duration-300"
          />

          {/* Top-Left Figma Tag Badge (consistent across all pages) */}
          <div
            style={{
              backgroundColor: activeGame.frameColor,
              color: activeGame.tagTextColor,
            }}
            className="absolute -top-3.5 left-4 font-mono text-[11px] font-black px-2.5 py-0.5 tracking-wider uppercase select-none shadow-xs transition-colors duration-300"
          >
            {t(activeGame.artboardTagEn, activeGame.artboardTagId)}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "snake" && (
              <motion.div
                key="snake"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
              >
                <SnakeGame />
              </motion.div>
            )}

            {activeTab === "tictactoe" && (
              <motion.div
                key="tictactoe"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
              >
                <TicTacToeGame />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
