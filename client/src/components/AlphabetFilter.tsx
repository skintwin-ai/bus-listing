/*
 * DESIGN: Dark Atlas Interface
 * A-Z alphabet filter component
 */

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface AlphabetFilterProps {
  activeLetter: string | null;
  availableLetters: string[];
  onLetterClick: (letter: string | null) => void;
}

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function AlphabetFilter({
  activeLetter,
  availableLetters,
  onLetterClick,
}: AlphabetFilterProps) {
  return (
    <div className="flex flex-wrap gap-1 justify-center">
      {/* All button */}
      <Button
        variant={activeLetter === null ? "default" : "ghost"}
        size="sm"
        onClick={() => onLetterClick(null)}
        className={`min-w-[40px] ${
          activeLetter === null
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        All
      </Button>

      {/* Letter buttons */}
      {ALPHABET.map((letter) => {
        const isAvailable = availableLetters.includes(letter);
        const isActive = activeLetter === letter;

        return (
          <motion.div
            key={letter}
            whileHover={isAvailable ? { scale: 1.1 } : {}}
            whileTap={isAvailable ? { scale: 0.95 } : {}}
          >
            <Button
              variant={isActive ? "default" : "ghost"}
              size="sm"
              onClick={() => isAvailable && onLetterClick(letter)}
              disabled={!isAvailable}
              className={`min-w-[36px] px-2 ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : isAvailable
                  ? "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  : "text-muted-foreground/30 cursor-not-allowed"
              }`}
            >
              {letter}
            </Button>
          </motion.div>
        );
      })}
    </div>
  );
}
