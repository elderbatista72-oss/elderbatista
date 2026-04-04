"use client";

import { useCallback, useState, useRef } from "react";
import { LetterCardProps } from "@/app/types";
import { useImagePreloader } from "@/app/hooks/useImagePreloader";

interface LetterCardClientProps extends LetterCardProps {
  isSelected?: boolean;
  isUsed?: boolean;
}

export function LetterCard({ letter, onClick, onDragStart, onDragEnd, isSelected = false, isUsed = false }: LetterCardClientProps) {
  const [isDragging, setIsDragging] = useState(false);
  const { preloadImages } = useImagePreloader();
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const cardRef = useRef<HTMLButtonElement>(null);

  const handleDragStart = useCallback((e: React.DragEvent) => {
    setIsDragging(true);
    e.dataTransfer.setData('text/plain', letter);
    onDragStart?.(letter);
  }, [letter, onDragStart]);

  const handleDragEnd = useCallback((e: React.DragEvent) => {
    setIsDragging(false);
    const x = e.clientX;
    const y = e.clientY;
    onDragEnd?.(letter, x, y);
  }, [letter, onDragEnd]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (isUsed) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    setIsDragging(true);
    onDragStart?.(letter);
  }, [letter, onDragStart, isUsed]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!touchStartRef.current || !cardRef.current) return;
    
    const touch = e.touches[0];
    const deltaX = Math.abs(touch.clientX - touchStartRef.current.x);
    const deltaY = Math.abs(touch.clientY - touchStartRef.current.y);
    
    if (deltaX > 10 || deltaY > 10) {
      const rect = cardRef.current.getBoundingClientRect();
      cardRef.current.style.position = 'fixed';
      cardRef.current.style.left = `${touch.clientX - rect.width / 2}px`;
      cardRef.current.style.top = `${touch.clientY - rect.height / 2}px`;
      cardRef.current.style.width = `${rect.width}px`;
      cardRef.current.style.height = `${rect.height}px`;
      cardRef.current.style.zIndex = '9999';
      cardRef.current.style.opacity = '0.8';
      cardRef.current.style.pointerEvents = 'none';
    }
  }, []);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    if (!touchStartRef.current || !cardRef.current) return;
    
    const touch = e.changedTouches[0];
    setIsDragging(false);
    
    cardRef.current.style.position = '';
    cardRef.current.style.left = '';
    cardRef.current.style.top = '';
    cardRef.current.style.width = '';
    cardRef.current.style.height = '';
    cardRef.current.style.zIndex = '';
    cardRef.current.style.opacity = '';
    cardRef.current.style.pointerEvents = '';
    
    onDragEnd?.(letter, touch.clientX, touch.clientY);
    touchStartRef.current = null;
  }, [letter, onDragEnd]);

  const handleClick = useCallback(() => {
    if (isDragging || isUsed) return;
    onClick?.(letter);
  }, [letter, onClick, isDragging, isUsed]);

  const handleMouseEnter = useCallback(() => {
    preloadImages(letter);
  }, [letter, preloadImages]);

  return (
    <button
      ref={cardRef}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      draggable={!isUsed}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`letter-card ${isUsed ? 'used' : ''}`}
      style={{ touchAction: "none", letterSpacing: "0.1em" }}
    >
      {letter.toUpperCase()}
    </button>
  );
}
