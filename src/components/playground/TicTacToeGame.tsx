"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Trophy, RotateCcw, Bot, Users, MinusCircle } from "lucide-react";

type Player = "X" | "O" | null;

const WINNING_COMBOS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function pickRandomIndex(length: number): number {
  return Math.floor(Math.random() * length);
}

export default function TicTacToeGame() {
  const { t } = useLanguage();
  const botTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState<boolean>(true);
  const [vsBot, setVsBot] = useState<boolean>(true);
  const [scoreX, setScoreX] = useState<number>(0);
  const [scoreO, setScoreO] = useState<number>(0);
  const [draws, setDraws] = useState<number>(0);

  useEffect(() => {
    return () => {
      if (botTimerRef.current) {
        clearTimeout(botTimerRef.current);
      }
    };
  }, []);

  // Check winner
  const checkWinner = (squares: Player[]): { winner: Player; line?: number[] } | null => {
    for (const combo of WINNING_COMBOS) {
      const [a, b, c] = combo;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line: combo };
      }
    }
    return null;
  };

  const winInfo = checkWinner(board);
  const isDraw = !winInfo && board.every((cell) => cell !== null);

  const makeMove = (index: number, player: "X" | "O", currentBoard: Player[]) => {
    const nextBoard = [...currentBoard];
    nextBoard[index] = player;
    setBoard(nextBoard);

    const result = checkWinner(nextBoard);
    if (result) {
      if (result.winner === "X") setScoreX((s) => s + 1);
      else setScoreO((s) => s + 1);
      return;
    }

    if (nextBoard.every((cell) => cell !== null)) {
      setDraws((d) => d + 1);
      return;
    }

    if (vsBot && player === "X") {
      setIsXNext(false);
      if (botTimerRef.current) {
        clearTimeout(botTimerRef.current);
      }
      botTimerRef.current = setTimeout(() => {
        botTimerRef.current = null;
        makeBotMove(nextBoard);
      }, 350);
    } else {
      setIsXNext(player === "O");
    }
  };

  const makeBotMove = (currentBoard: Player[]) => {
    const emptyIndices = currentBoard
      .map((val, idx) => (val === null ? idx : null))
      .filter((v): v is number => v !== null);

    if (emptyIndices.length === 0) return;

    // 1. Can Bot win right now?
    for (const idx of emptyIndices) {
      const copy = [...currentBoard];
      copy[idx] = "O";
      if (checkWinner(copy)?.winner === "O") {
        finalizeBotMove(idx, currentBoard);
        return;
      }
    }

    // 2. Can player X win? Block them!
    for (const idx of emptyIndices) {
      const copy = [...currentBoard];
      copy[idx] = "X";
      if (checkWinner(copy)?.winner === "X") {
        finalizeBotMove(idx, currentBoard);
        return;
      }
    }

    // 3. Take center if open
    if (emptyIndices.includes(4)) {
      finalizeBotMove(4, currentBoard);
      return;
    }

    // 4. Random available move
    const randomIdx = emptyIndices[pickRandomIndex(emptyIndices.length)];
    finalizeBotMove(randomIdx, currentBoard);
  };

  const finalizeBotMove = (index: number, currentBoard: Player[]) => {
    const nextBoard = [...currentBoard];
    nextBoard[index] = "O";
    setBoard(nextBoard);
    setIsXNext(true);

    const result = checkWinner(nextBoard);
    if (result) {
      setScoreO((s) => s + 1);
      return;
    }
    if (nextBoard.every((c) => c !== null)) {
      setDraws((d) => d + 1);
    }
  };

  const handleCellClick = (index: number) => {
    if (board[index] || winInfo || isDraw) return;
    if (vsBot && !isXNext) return; // Wait for bot

    makeMove(index, isXNext ? "X" : "O", board);
  };

  const handleResetBoard = () => {
    if (botTimerRef.current) {
      clearTimeout(botTimerRef.current);
      botTimerRef.current = null;
    }
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  return (
    <div className="relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-neutral-200 mb-6">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 block mb-1">
            {t("Classic strategy puzzle", "Puzzle strategi klasik")}
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-[#111212] tracking-tight">
            {t("Tic-Tac-Toe", "Duel Tic-Tac-Toe")}
          </h3>
        </div>

        {/* Mode Switcher & Reset */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-semibold select-none">
          <button
            type="button"
            onClick={() => {
              setVsBot(true);
              handleResetBoard();
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 transition-colors cursor-pointer ${
              vsBot ? "bg-[#111212] text-white" : "bg-[#EDEDED] text-[#111212] hover:bg-neutral-200"
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            <span>{t("vs Bot", "vs Bot")}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setVsBot(false);
              handleResetBoard();
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 transition-colors cursor-pointer ${
              !vsBot ? "bg-[#111212] text-white" : "bg-[#EDEDED] text-[#111212] hover:bg-neutral-200"
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>{t("2 Players", "2 Pemain")}</span>
          </button>

          <button
            type="button"
            onClick={handleResetBoard}
            className="p-2 bg-[#EDEDED] hover:bg-[#111212] hover:text-white text-[#111212] transition-colors cursor-pointer"
            title={t("Reset game", "Reset permainan")}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Flat Pastel Score Tally Board */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 font-mono text-xs font-semibold mb-6 select-none">
        <div className="px-4 py-2 bg-[#A8E5FF]/45 text-[#111212] flex items-center gap-2">
          <span className="font-bold text-sm">✕</span>
          <span>{t("Player X:", "Pemain X:")}</span>
          <span className="text-sm font-bold">{scoreX}</span>
        </div>
        <div className="px-4 py-2 bg-[#EDEDED] text-neutral-700 flex items-center gap-2">
          <span>{t("Draw:", "Seri:")}</span>
          <span className="text-sm font-bold">{draws}</span>
        </div>
        <div className="px-4 py-2 bg-[#FADBD8]/70 text-[#611530] flex items-center gap-2">
          <span className="font-bold text-sm">◯</span>
          <span>{vsBot ? "Bot O:" : t("Player O:", "Pemain O:")}</span>
          <span className="text-sm font-bold">{scoreO}</span>
        </div>
      </div>

      {/* 3x3 Grid Board */}
      <div className="relative w-full max-w-xs sm:max-w-sm mx-auto aspect-square bg-[#F8F9FA] border border-neutral-200 p-3 sm:p-4 select-none">
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3 w-full h-full">
          {board.map((cell, idx) => {
            const isWinningCell = winInfo?.line?.includes(idx);

            return (
              <motion.button
                key={idx}
                type="button"
                onClick={() => handleCellClick(idx)}
                whileHover={{ scale: cell ? 1 : 1.03 }}
                whileTap={{ scale: cell ? 1 : 0.96 }}
                className={`relative aspect-square border flex items-center justify-center text-4xl sm:text-5xl font-bold font-mono cursor-pointer transition-colors ${
                  isWinningCell
                    ? "bg-[#FEF08A] border-[#EAB308]"
                    : cell
                    ? "bg-white border-neutral-200"
                    : "bg-white border-neutral-200 hover:bg-[#EDEDED]"
                }`}
              >
                <AnimatePresence>
                  {cell === "X" && (
                    <motion.span
                      initial={{ scale: 0, rotate: -35 }}
                      animate={{ scale: 1, rotate: 0 }}
                      className="text-[#111212]"
                    >
                      ✕
                    </motion.span>
                  )}
                  {cell === "O" && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-[#E11D5A]"
                    >
                      ◯
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Status Announcement Banner */}
      <div className="mt-6 text-center">
        {winInfo ? (
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#A9DFBF] font-mono text-xs sm:text-sm font-bold text-[#0D4834]"
          >
            <Trophy className="w-4 h-4" />
            <span>
              {t(
                `${winInfo.winner === "X" ? "Player X" : vsBot ? "Bot O" : "Player O"} wins!`,
                `${winInfo.winner === "X" ? "Pemain X" : vsBot ? "Bot O" : "Pemain O"} menang!`
              )}
            </span>
          </motion.div>
        ) : isDraw ? (
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FBE5A2] font-mono text-xs sm:text-sm font-bold text-[#593E08]">
            <MinusCircle className="w-4 h-4" />
            <span>{t("It's a draw!", "Hasil imbang!")}</span>
          </div>
        ) : (
          <div className="font-mono text-xs text-neutral-600">
            {t("Turn:", "Giliran:")}{" "}
            <span className="font-semibold text-[#111212]">
              {isXNext
                ? t("Player X (✕)", "Pemain X (✕)")
                : vsBot
                ? "Bot O (◯)..."
                : t("Player O (◯)", "Pemain O (◯)")}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}