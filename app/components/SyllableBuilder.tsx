"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";
import { SyllableBuilderProps } from "@/app/types";

export interface SyllableBuilderRef {
  slot1: HTMLDivElement | null;
  slot2: HTMLDivElement | null;
  slot3: HTMLDivElement | null;
}

export const SyllableBuilder = forwardRef<SyllableBuilderRef, SyllableBuilderProps>(
  function SyllableBuilder({ syllable, isValid, isInvalid, isDragging = false, showSyllableResult = false, formedSyllable = "", showExtendPrompt = false }, ref) {
    const internalSlot1Ref = useRef<HTMLDivElement>(null);
    const internalSlot2Ref = useRef<HTMLDivElement>(null);
    const internalSlot3Ref = useRef<HTMLDivElement>(null);

    useImperativeHandle(ref, () => ({
      slot1: internalSlot1Ref.current,
      slot2: internalSlot2Ref.current,
      slot3: internalSlot3Ref.current,
    }));

    const letterSlots = [0, 1, 2];

    return (
      <div className="syllable-builder">
        {letterSlots.map((index) => (
          <div
            key={index}
            ref={index === 0 ? internalSlot1Ref : index === 1 ? internalSlot2Ref : internalSlot3Ref}
            className={`slot ${syllable[index] ? 'filled' : ''} ${isInvalid ? 'slot-invalid' : ''} ${showSyllableResult && isValid ? 'slot-valid' : ''}`}
            style={{ letterSpacing: "0.1em" }}
          >
            {syllable[index] || "?"}
          </div>
        ))}
        
        <span className="equals-sign">=</span>
        
        <div
          className={`result-slot ${isInvalid ? 'slot-invalid' : ''} ${showSyllableResult && formedSyllable && !isInvalid ? 'slot-valid' : ''}`}
          style={{ letterSpacing: "0.1em" }}
        >
          {isInvalid ? (
            <span style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>✕</span>
          ) : (
            formedSyllable || "?"
          )}
        </div>

        {showExtendPrompt && (
          <div
            style={{
              position: 'absolute',
              width: '2vw',
              height: '2vw',
              minWidth: '20px',
              minHeight: '20px',
              borderRadius: '50%',
              background: '#ffc107',
              animation: 'pulse 0.6s ease-in-out infinite',
            }}
          />
        )}
      </div>
    );
  }
);
