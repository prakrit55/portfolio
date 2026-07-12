"use client";

import Image, { ImageProps } from "next/image";
import { useState, useEffect } from "react";

interface ScotchedPhotoProps {
  image: ImageProps;
  containerClassName?: string;
}

const ScotchedPhoto: React.FC<ScotchedPhotoProps> = ({ image, containerClassName }) => {
  const [clickedScotches, setClickedScotches] = useState(new Set<number>());
  const [isFalling, setIsFalling] = useState(false);
  const [showOrderError, setShowOrderError] = useState(false);
  const [showEmojis, setShowEmojis] = useState(false);

  useEffect(() => {
    if (clickedScotches.size === 2) {
      // Add a small delay for the user to see the second click before it falls
      const timer = setTimeout(() => setIsFalling(true), 100);
      return () => clearTimeout(timer);
    }
  }, [clickedScotches]);

  useEffect(() => {
    if (isFalling) {
      // Delay showing the emojis until the photo has cleared their perimeter (400ms)
      const timer = setTimeout(() => setShowEmojis(true), 400);
      return () => clearTimeout(timer);
    }
  }, [isFalling]);

  useEffect(() => {
    if (showOrderError) {
      const timer = setTimeout(() => setShowOrderError(false), 1500);
      return () => clearTimeout(timer);
    }
  }, [showOrderError]);

  const handleScotchClick = (scotchId: number) => {
    if (isFalling) return;

    if (scotchId === 2 && !clickedScotches.has(1)) {
      setShowOrderError(true);
      return;
    }

    if (clickedScotches.has(scotchId)) return;
    setClickedScotches((prev) => new Set(prev).add(scotchId));
    setShowOrderError(false);
  };

  const getTooltipText = () => {
    if (showOrderError) {
      return "⚠️ Remove the bottom-left tape first!";
    }
    if (!clickedScotches.has(1)) {
      return "👇 Remove bottom-left tape to open";
    }
    if (!clickedScotches.has(2)) {
      return "👆 Now remove top-right tape!";
    }
    return null;
  };

  const tooltipText = getTooltipText();
  const fallAnimationClasses = isFalling
    ? "transition-all duration-[1500ms] ease-in transform translate-y-[100vh] rotate-[-28deg] origin-top-right"
    : clickedScotches.has(1)
    ? "transition-all duration-[1000ms] ease-out transform rotate-[-28deg] origin-top-right"
    : "transition-all duration-[500ms] ease-out origin-top-right";

  return (
    <div className={`${containerClassName || ""} absolute`}>
      {showEmojis && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 z-10">
          <div className="whitespace-nowrap text-white font-kalam text-xs sm:text-sm animate-pulse z-30 select-none -rotate-2">
            🎵 Tap to play!
          </div>
          <div className="flex items-center justify-center gap-4">
            <a
              href="https://www.youtube.com/watch?v=7ROF6a1_hfY&t=20s"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform duration-200"
              aria-label="Surprise link 1">
              <span className="text-5xl animate-pulse" role="img" aria-hidden="true">
                💽
              </span>
            </a>
            <a
              href="https://www.youtube.com/watch?v=udgrClXV26Y&list=RDudgrClXV26Y&t=43s"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform duration-200"
              aria-label="Surprise link 2">
              <span className="text-5xl animate-pulse" role="img" aria-hidden="true">
                🎧
              </span>
            </a>
            <a
              href="https://www.youtube.com/watch?v=2Vv-BfVoq4g&t=157s"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform duration-200"
              aria-label="Surprise link 4">
              <span className="text-5xl animate-pulse" role="img" aria-hidden="true">
                📻
              </span>
            </a>
          </div>
        </div>
      )}

      <div className={`${fallAnimationClasses} z-20`}>
        <Image {...image} alt="Picture of the webmaster" className="relative w-full border-8 bg-white border-white" />
        
        {/* Bottom-Left Tape Container */}
        <div className="absolute bottom-2 -left-4 w-16 h-6">
          <div
            onClick={() => handleScotchClick(1)}
            className={`absolute inset-0 bg-white/50 transform rotate-45 backdrop-blur-sm cursor-pointer transition-all duration-300 ${
              clickedScotches.has(1) ? "opacity-0 pointer-events-none" : "opacity-100 hover:scale-105"
            }`}
          />
          {!clickedScotches.has(1) && (
            <div className={`absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-black font-kalam text-[10px] animate-pulse z-30 select-none ${
              showOrderError ? "text-rose-600 animate-bounce scale-110" : ""
            }`}>
              {showOrderError ? "⚠️ Peel first!" : "⤵️ Peel"}
            </div>
          )}
        </div>

        {/* Top-Right Tape Container */}
        <div className="absolute top-2 -right-4 w-16 h-6">
          <div
            onClick={() => handleScotchClick(2)}
            className={`absolute inset-0 bg-white/50 transform rotate-45 backdrop-blur-sm cursor-pointer transition-all duration-300 ${
              clickedScotches.has(2) ? "opacity-0 pointer-events-none" : "opacity-100 hover:scale-105"
            }`}
          />
          {clickedScotches.has(1) && !clickedScotches.has(2) && (
            <div className={`absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-black font-kalam text-[10px] animate-pulse z-30 select-none ${
              showOrderError ? "text-rose-600 animate-bounce scale-110" : ""
            }`}>
              Now this ⤴️
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScotchedPhoto;
