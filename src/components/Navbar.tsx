import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);

type SimpleSmoother = {
  paused: (value?: boolean) => boolean | void;
  scrollTop: (value?: number) => number | void;
  scrollTo: (target: string | Element, smooth?: boolean) => void;
  kill: () => void;
};

export let smoother: SimpleSmoother;

const createSmoother = (): SimpleSmoother => {
  let isPaused = false;

  return {
    paused(value?: boolean) {
      if (typeof value === "boolean") {
        isPaused = value;
        document.body.style.overflow = value ? "hidden" : "";
        return;
      }
      return isPaused;
    },

    scrollTop(value?: number) {
      if (typeof value === "number") {
        window.scrollTo({ top: value, behavior: "auto" });
        return;
      }
      return window.scrollY;
    },

    scrollTo(target: string | Element, smooth = true) {
      if (typeof target === "string") {
        const element = document.querySelector(target);
        if (element) {
          element.scrollIntoView({
            behavior: smooth ? "smooth" : "auto",
            block: "start",
          });
        }
        return;
      }

      target.scrollIntoView({
        behavior: smooth ? "smooth" : "auto",
        block: "start",
      });
    },

    kill() {
      document.body.style.overflow = "";
    },
  };
};

const Navbar = () => {
  useEffect(() => {
    smoother = createSmoother();

    smoother.scrollTop(0);
    smoother.paused(true);

    const links = document.querySelectorAll(".header ul a");

    const handleClick = (e: Event) => {
      if (window.innerWidth > 1024) {
        e.preventDefault();
        const elem = e.currentTarget as HTMLAnchorElement;
        const section = elem.getAttribute("data-href");

        if (section) {
          smoother.scrollTo(section, true);
        }
      }
    };

    links.forEach((elem) => {
      elem.addEventListener("click", handleClick);
    });

    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      links.forEach((elem) => {
        elem.removeEventListener("click", handleClick);
      });
      window.removeEventListener("resize", handleResize);
      smoother?.kill();
    };
  }, []);

  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          GB
        </a>

        <a
          href="mailto:gauravbisht28112004@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          gauravbisht28112004@gmail.com
        </a>

        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;