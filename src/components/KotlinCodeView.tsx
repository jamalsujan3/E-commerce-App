import React, { useState } from "react";
import { Play, Copy, Check, Terminal, ExternalLink, Code } from "lucide-react";
import { KOTLIN_CODE_SNIPPETS } from "../mockData";

interface KotlinCodeViewProps {
  activeScreen: string;
}

export const KotlinCodeView: React.FC<KotlinCodeViewProps> = ({ activeScreen }) => {
  const [copied, setCopied] = useState(false);

  // Fallback defaults if template has brief placeholder
  const activeCodeSnippet = KOTLIN_CODE_SNIPPETS[activeScreen] || 
    `package com.virsa.heritage.ui.generic

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.sp

/**
 * Developed strictly for VIRSA Android E-Commerce 
 * Screen Category: ${activeScreen}
 */
@Composable
fun ${activeScreen.replace(/[^a-zA-Z0-9]/g, "")}Screen() {
    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(Color(0xFFFDF8F8)),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = "Jetpack Compose Screen: ${activeScreen}",
            fontSize = 16.sp,
            color = Color.Black
        )
    }
}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeCodeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 bg-neutral-950 border border-neutral-800 rounded-3xl p-5 flex flex-col min-h-[480px] text-white overflow-hidden font-mono text-xs">
      {/* IDE Top window controls */}
      <div className="flex justify-between items-center border-b border-neutral-850 pb-3 mb-3 shrink-0">
        <div className="flex items-center gap-2">
          {/* Mac window dots */}
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 block"></span>
          </div>
          <span className="text-[10px] text-neutral-400 font-bold ml-2 tracking-wide flex items-center gap-1">
            <Code className="w-3.5 h-3.5 text-blue-400" />
            {activeScreen.replace(/\s+/g, "")}Screen.kt
          </span>
        </div>

        <button 
          onClick={handleCopy}
          className="bg-neutral-850 hover:bg-neutral-800 px-3.5 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1.5 border border-neutral-800 transition-colors uppercase tracking-wider"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-green-400" />
              <span>Copied Out!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-neutral-400" />
              <span>Copy Jetpack Compose</span>
            </>
          )}
        </button>
      </div>

      {/* Code Text Window */}
      <div className="flex-1 overflow-auto pr-1">
        <pre className="text-[11px] leading-relaxed font-mono text-neutral-300 p-2 select-text bg-[#070707] rounded-xl border border-neutral-900/60 font-medium">
          <code>
            {activeCodeSnippet}
          </code>
        </pre>
      </div>

      {/* Handoff footer guide details */}
      <div className="border-t border-neutral-850 pt-3 mt-3 shrink-0 text-[10px] text-neutral-500 flex justify-between items-center bg-transparent">
        <span className="flex items-center gap-1 font-sans">
          <Terminal className="w-3 h-3 text-emerald-400" />
          Production-Ready Jetpack Compose Spec Sheet
        </span>
        <span className="font-mono text-[9px] text-[#C6A87C] font-semibold flex items-center gap-0.5">
          API 34+ Support <ExternalLink className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
};
