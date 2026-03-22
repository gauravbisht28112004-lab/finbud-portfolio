import gsap from "gsap";
import { smoother } from "../Navbar";

type SplitResult = {
  chars: HTMLElement[];
  words: HTMLElement[];
  lines: HTMLElement[];
  revert: () => void;
};

function splitText(
  target: string | Element | Element[],
  options: { type?: string; linesClass?: string } = {}
): SplitResult {
  const elements: Element[] =
    typeof target === "string"
      ? Array.from(document.querySelectorAll(target))
      : Array.isArray(target)
      ? target
      : [target];

  const originals = new Map<Element, string>();
  const chars: HTMLElement[] = [];
  const words: HTMLElement[] = [];
  const lines: HTMLElement[] = [];

  elements.forEach((el) => {
    originals.set(el, el.innerHTML);

    const text = (el.textContent || "").trim();
    el.innerHTML = "";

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

    el.appendChild(line);
    lines.push(line);
  });

  return {
    chars,
    words,
    lines,
    revert: () => {
      originals.forEach((html, el) => {
        el.innerHTML = html;
      });
    },
  };
}

export function initialFX() {
  document.body.style.overflowY = "auto";

  if (smoother && typeof smoother.paused === "function") {
    smoother.paused(false);
  }

  const main = document.getElementsByTagName("main")[0];
  if (main) {
    main.classList.add("main-active");
  }

  gsap.to("body", {
    backgroundColor: "#0a0e17",
    duration: 0.5,
    delay: 1,
  });

  const landingText = splitText(
    [
      ...document.querySelectorAll(
        ".landing-info h3, .landing-intro h2, .landing-intro h1"
      ),
    ],
    {
      type: "chars,lines",
      linesClass: "split-line",
    }
  );

  gsap.fromTo(
    landingText.chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  const textProps = { type: "chars,lines", linesClass: "split-h2" };

  const landingText2 = splitText(".landing-h2-info", textProps);

  gsap.fromTo(
    landingText2.chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  gsap.fromTo(
    ".landing-info-h2",
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      y: 0,
      delay: 0.8,
    }
  );

  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );

  const landingText3 = splitText(".landing-h2-info-1", textProps);
  const landingText4 = splitText(".landing-h2-1", textProps);
  const landingText5 = splitText(".landing-h2-2", textProps);

  loopText(landingText2, landingText3);
  loopText(landingText4, landingText5);
}

function loopText(text1: SplitResult, text2: SplitResult) {
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
  const delay = 4;
  const delay2 = delay * 2 + 1;

  tl.fromTo(
    text2.chars,
    { opacity: 0, y: 80 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power3.inOut",
      y: 0,
      stagger: 0.1,
      delay: delay,
    },
    0
  )
    .fromTo(
      text1.chars,
      { y: 80 },
      {
        duration: 1.2,
        ease: "power3.inOut",
        y: 0,
        stagger: 0.1,
        delay: delay2,
      },
      1
    )
    .fromTo(
      text1.chars,
      { y: 0 },
      {
        y: -80,
        duration: 1.2,
        ease: "power3.inOut",
        stagger: 0.1,
        delay: delay,
      },
      0
    )
    .to(
      text2.chars,
      {
        y: -80,
        duration: 1.2,
        ease: "power3.inOut",
        stagger: 0.1,
        delay: delay2,
      },
      1
    );
}