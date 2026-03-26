import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);

  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };

  useEffect(() => {
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", () => handleClick(container));
        }
      });
    }

    return () => {
      containerRef.current.forEach((container) => {
        if (container) {
          container.removeEventListener("click", () => handleClick(container));
        }
      });
    };
  }, []);

  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>

      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>

          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>

            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>LOAN ASSISTANCE</h3>
              <h4>Helping clients secure the right loan solutions</h4>
              <p>
                I assist individuals and businesses in getting personal,
                business, and other loan solutions by connecting them with
                trusted banking partners and NBFC's. From documentation to approval,
                I help make the process smooth and reliable.
              </p>

              <h5>Services & support</h5>
              <div className="what-content-flex">
                <div className="what-tags">Personal Loans</div>
                <div className="what-tags">Business Loans</div>
                <div className="what-tags">Loan Guidance</div>
                <div className="what-tags">Bank Coordination</div>
                <div className="what-tags">Documentation</div>
                <div className="what-tags">Application Support</div>
                <div className="what-tags">Quick Processing</div>
                <div className="what-tags">Client Assistance</div>
              </div>

              <div className="what-arrow"></div>
            </div>
          </div>

          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>

            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>OVERDRAFT & CREDIT</h3>
              <h4>Flexible financial support for cash flow needs</h4>
              <p>
                I help clients access overdraft facilities and suitable credit
                options from banks and NBFC's based on their financial requirements.
                My focus is to provide practical, fast, and tailored support
                for better financial management.
              </p>

              <h5>Services & support</h5>
              <div className="what-content-flex">
                <div className="what-tags">Overdraft Facility</div>
                <div className="what-tags">Credit Support</div>
                <div className="what-tags">Banking Solutions</div>
                <div className="what-tags">Financial Guidance</div>
                <div className="what-tags">Cash Flow Help</div>
                <div className="what-tags">Client Advisory</div>
                <div className="what-tags">Fast Assistance</div>
                <div className="what-tags">Trusted Support</div>
              </div>

              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");

  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}