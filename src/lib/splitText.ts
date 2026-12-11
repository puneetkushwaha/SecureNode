export interface SplitResult {
  words: HTMLSpanElement[];
  chars: HTMLSpanElement[];
  revert: () => void;
}

/**
 * Splits an element's text content into word and character spans
 * so GSAP timelines can animate them with SplitText-like precision.
 */
export function splitElementText(el: HTMLElement): SplitResult {
  const originalHTML = el.innerHTML;
  const text = el.textContent ?? "";
  el.innerHTML = "";

  const words: HTMLSpanElement[] = [];
  const chars: HTMLSpanElement[] = [];

  const tokens = text.split(/(\s+)/);
  for (const token of tokens) {
    if (!token) continue;
    if (/^\s+$/.test(token)) {
      el.appendChild(document.createTextNode(" "));
      continue;
    }

    const wordSpan = document.createElement("span");
    wordSpan.className = "word";
    wordSpan.style.display = "inline-block";

    for (const ch of Array.from(token)) {
      const charSpan = document.createElement("span");
      charSpan.className = "char";
      charSpan.style.display = "inline-block";
      charSpan.textContent = ch;
      wordSpan.appendChild(charSpan);
      chars.push(charSpan);
    }

    el.appendChild(wordSpan);
    words.push(wordSpan);
  }

  return {
    words,
    chars,
    revert: () => {
      el.innerHTML = originalHTML;
    },
  };
}
