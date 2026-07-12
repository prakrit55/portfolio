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

  useEffect(() => {
    if (clickedScotches.size === 2) {
      // Add a small delay for the user to see the second click before it falls
      const timer = setTimeout(() => setIsFalling(true), 100);
      return () => clearTimeout(timer);
    }
  }, [clickedScotches]);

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
  const fallAnimationClasses =
    isFalling ? "transition-all duration-[1500ms] ease-in transform translate-y-[100vh] rotate-[30deg]" : "";

  return (
    <div className={`${containerClassName || ""} absolute`}>
      {tooltipText && (
        <div className={`absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 font-kalam text-xs sm:text-sm rounded-md shadow-md transition-all duration-300 z-30 -rotate-2 select-none border ${
          showOrderError 
            ? "bg-rose-100 text-rose-800 border-rose-300 animate-bounce" 
            : "bg-amber-100 text-amber-900 border-amber-200"
        }`}>
          {tooltipText}
        </div>
      )}

      <a
        href="https://www.youtube.com/watch?v=7ROF6a1_hfY"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0 flex items-center justify-center z-10"
        aria-label="A surprise link">
        <span className="text-5xl" role="img" aria-hidden="true">
          🎶🎶🎶🎧🎧🔊
        </span>
      </a>

      <div className={`${fallAnimationClasses} z-20`}>
        <Image {...image} alt="Picture of the webmaster" className="relative w-full border-8 bg-white border-white" />
        <div
          onClick={() => handleScotchClick(1)}
          className={`absolute bottom-0 -left-4 w-16 h-6 bg-white/50 transform rotate-45 backdrop-blur-sm cursor-pointer transition-opacity duration-300 ${
            clickedScotches.has(1) ? "opacity-0" : "opacity-100"
          }`}
        />
        <div
          onClick={() => handleScotchClick(2)}
          className={`absolute top-0 -right-4 w-16 h-6 bg-white/50 transform rotate-45 backdrop-blur-sm cursor-pointer transition-opacity duration-300 ${
            clickedScotches.has(2) ? "opacity-0" : "opacity-100"
          }`}
        />
      </div>
    </div>
  );
};

export default ScotchedPhoto;
