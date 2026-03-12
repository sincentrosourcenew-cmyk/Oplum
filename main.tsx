@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
}

body {
  background-color: #f8fafc;
  color: #0f172a;
}

/* The Core Animations - Light Theme */
.core-wrapper {
  perspective: 1000px;
  transform-style: preserve-3d;
}

.core-ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1px solid rgba(59, 130, 246, 0.4); /* Blue 500 */
  box-shadow: 0 0 15px rgba(99, 102, 241, 0.1), inset 0 0 15px rgba(99, 102, 241, 0.1); /* Indigo 500 */
}

.core-ring-1 { animation: spinX 12s linear infinite; }
.core-ring-2 { animation: spinY 16s linear infinite; }
.core-ring-3 { animation: spinZ 14s linear infinite; }

.core-fast .core-ring-1 { animation-duration: 3s; border-color: rgba(59, 130, 246, 0.8); box-shadow: 0 0 30px rgba(59, 130, 246, 0.3), inset 0 0 30px rgba(59, 130, 246, 0.3); }
.core-fast .core-ring-2 { animation-duration: 4s; border-color: rgba(59, 130, 246, 0.8); box-shadow: 0 0 30px rgba(59, 130, 246, 0.3), inset 0 0 30px rgba(59, 130, 246, 0.3); }
.core-fast .core-ring-3 { animation-duration: 3.5s; border-color: rgba(59, 130, 246, 0.8); box-shadow: 0 0 30px rgba(59, 130, 246, 0.3), inset 0 0 30px rgba(59, 130, 246, 0.3); }

@keyframes spinX { 0% { transform: rotateX(0deg) rotateY(45deg); } 100% { transform: rotateX(360deg) rotateY(45deg); } }
@keyframes spinY { 0% { transform: rotateY(0deg) rotateZ(45deg); } 100% { transform: rotateY(360deg) rotateZ(45deg); } }
@keyframes spinZ { 0% { transform: rotateZ(0deg) rotateX(45deg); } 100% { transform: rotateZ(360deg) rotateX(45deg); } }

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 4px;
  height: 4px;
}
::-webkit-scrollbar-track {
  background: #f8fafc;
}
::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 2px;
}

/* Markdown Styles - Light Theme */
.markdown-body p { margin-bottom: 0.75em; }
.markdown-body ul { list-style-type: disc; padding-inline-start: 1.5em; margin-bottom: 0.75em; }
.markdown-body ol { list-style-type: decimal; padding-inline-start: 1.5em; margin-bottom: 0.75em; }
.markdown-body strong { font-weight: 700; color: #0f172a; }
.markdown-body code { background: rgba(0,0,0,0.05); padding: 0.2em 0.4em; border-radius: 0.25em; font-family: var(--font-mono); color: #ef4444; }
.markdown-body pre { background: #f1f5f9; padding: 1em; border-radius: 0.5em; overflow-x: auto; margin-bottom: 0.75em; border: 1px solid #e2e8f0; }
.markdown-body pre code { background: transparent; padding: 0; color: #334155; }
.markdown-body a { color: #2563eb; text-decoration: underline; }

/* Dark Mode Markdown Styles (XCE7E Mode) */
.dark-mode-markdown {
  color: #e5e7eb;
}
.dark-mode-markdown strong { color: #f8fafc; }
.dark-mode-markdown code { background: rgba(255,255,255,0.1); color: #f472b6; }
.dark-mode-markdown pre { background: #111827; border: 1px solid #374151; }
.dark-mode-markdown pre code { color: #e2e8f0; }
.dark-mode-markdown a { color: #d946ef; }
.dark-mode-markdown h1, .dark-mode-markdown h2, .dark-mode-markdown h3, .dark-mode-markdown h4 { color: #f8fafc; }
