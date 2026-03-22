import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type SplitResult = {
  chars: HTMLElement[];
  words: HTMLElement[];
  lines: HTMLElement[];
  revert: () => void;
};

interface ParaElement extends HTMLElement {
  anim?: gsap.core.Animation;
  split?: SplitResult;
}

gsap.registerPlugin(ScrollTrigger);

function splitText(
  element: Element,
  options: { type?: string; linesClass?: string } = {}
): SplitResult {
  const originalHTML = element.innerHTML;
  const text = (element.textContent || "").trim();

  const chars: HTMLElement[] = [];
  const words: HTMLElement[] = [];
  const lines: HTMLElement[] = [];

  element.innerHTML = "";

  const line = document.createElement("div");
  line.className = options.linesClass || "split-line";
  line.style.display = "block";
  line.style.overflow = "hidden";

  const wordsData = text.split(" ");

  wordsData.forEach((wordText, wordIndex) => {
    const wordSpan = document.createElement("span");
    wordSpan.style.display = "inline-block";
    wordSpan.style.whiteSpace = "nowrap";

    [...wordText].forEach((char) => {
      const charSpan = document.createElement("span");
      charSpan.textContent = char;
      charSpan.style.display = "inline-block";
      wordSpan.appendChild(charSpan);
      chars.push(charSpan);
    });

    line.appendChild(wordSpan);
    words.push(wordSpan);

    if (wordIndex < wordsData.length - 1) {
      line.appendChild(document.createTextNode(" "));
    }
  });

  element.appendChild(line);
  lines.push(line);

  return {
    chars,
    words,
    lines,
    revert: () => {
      element.innerHTML = originalHTML;
    },
  };
}

export default function setSplitText() {
  ScrollTrigger.config({ ignoreMobileResize: true });

  if (window.innerWidth < 900) return;

  const paras: NodeListOf<ParaElement> = document.querySelectorAll(".para");
  const titles: NodeListOf<ParaElement> = document.querySelectorAll(".title");

  const triggerStart = window.innerWidth <= 1024 ? "top 60%" : "20% 60%";
  const toggleAction = "play pause resume reverse";

  paras.forEach((para: ParaElement) => {
    para.classList.add("visible");

    if (para.anim) {
      para.anim.progress(1).kill();
      para.split?.revert();
    }

    para.split = splitText(para, {
      type: "lines,words",
      linesClass: "split-line",
    });

    para.anim = gsap.fromTo(
      para.split.words,
      { autoAlpha: 0, y: 80 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: para.parentElement?.parentElement || para,
          toggleActions: toggleAction,
          start: triggerStart,
        },
        duration: 1,
        ease: "power3.out",
        y: 0,
        stagger: 0.02,
      }
    );
  });

  titles.forEach((title: ParaElement) => {
    if (title.anim) {
      title.anim.progress(1).kill();
      title.split?.revert();
    }

    title.split = splitText(title, {
      type: "chars,lines",
      linesClass: "split-line",
    });

    title.anim = gsap.fromTo(
      title.split.chars,
      { autoAlpha: 0, y: 80, rotate: 10 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: title.parentElement?.parentElement || title,
          toggleActions: toggleAction,
          start: triggerStart,
        },
        duration: 0.8,
        ease: "power2.inOut",
        y: 0,
        rotate: 0,
        stagger: 0.03,
      }
    );
  });

  ScrollTrigger.refresh();
}