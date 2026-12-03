export const blog = {
  "name": "Quantum Brief",
  "scope": "Quantum computing research and engineering",
  "description": "Quantum computing explained through research, hardware demonstrations and the software that makes experiments work.",
  "theme": "quantum",
  "origin": "https://codapus-studio.github.io",
  "sibling": {
    "name": "AI Brief",
    "url": "https://codapus-studio.github.io/ai-brief/"
  }
} as const;
export const xml = (s:string) => s.replace(/[&<>"']/g,(c)=>({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&apos;',
}[c] ?? c));
