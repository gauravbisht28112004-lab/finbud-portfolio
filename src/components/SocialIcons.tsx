import {
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
  useEffect(() => {
    const social = document.getElementById("social") as HTMLElement | null;
    if (!social) return;

    const cleanupFns: Array<() => void> = [];

    social.querySelectorAll("span").forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a") as HTMLElement | null;
      if (!link) return;

      let mouseX = elem.offsetWidth / 2;
      let mouseY = elem.offsetHeight / 2;
      let currentX = 0;
      let currentY = 0;
      let animationFrameId = 0;

      const updatePosition = () => {
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;

        link.style.setProperty("--siLeft", `${currentX}px`);
        link.style.setProperty("--siTop", `${currentY}px`);

        animationFrameId = requestAnimationFrame(updatePosition);
      };

      const onMouseMove = (e: MouseEvent) => {
        const rect = elem.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x < 40 && x > 10 && y < 40 && y > 5) {
          mouseX = x;
          mouseY = y;
        } else {
          mouseX = rect.width / 2;
          mouseY = rect.height / 2;
        }
      };

      elem.addEventListener("mousemove", onMouseMove);
      elem.addEventListener("mouseleave", () => {
        mouseX = elem.offsetWidth / 2;
        mouseY = elem.offsetHeight / 2;
      });

      updatePosition();

      cleanupFns.push(() => {
        elem.removeEventListener("mousemove", onMouseMove);
        cancelAnimationFrame(animationFrameId);
      });
    });

    return () => {
      cleanupFns.forEach((fn) => fn());
    };
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">

        {/* LinkedIn */}
        <span>
          <a
            href="https://www.linkedin.com/in/finbud-financial-6912593b8?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedinIn />
          </a>
        </span>

        {/* WhatsApp */}
        <span>
          <a
            href="https://wa.me/919540303660"
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp />
          </a>
        </span>

        {/* Instagram */}
        <span>
          <a
            href="https://www.instagram.com/finbud_financial"
            target="_blank"
            rel="noreferrer"
          >
            <FaInstagram />
          </a>
        </span>

      </div>

      {/* Resume Button */}
      <a
        className="resume-button"
        href="#"
        target="_blank"
        rel="noreferrer"
      >
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;