import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "Finbud Financial",
    category: "Financial Services Platform",
    description:
      "A platform designed to help individuals and businesses access loans and credit solutions through trusted banking partners with smooth guidance and fast processing.",
    tools:
      "Loan Assistance, Credit Solutions, Overdraft Support, Client Consultation, Bank Coordination",
    image: "/images/finbudfinancial.png",
  },
  {
    title: "Loan Support Services",
    category: "Loan Processing & Assistance",
    description:
      "A service-focused platform that simplifies the loan journey by helping clients with application support, documentation, and coordination for quicker approvals.",
    tools:
      "Personal Loans, Business Loans, Documentation Support, Application Guidance, Approval Assistance",
    image: "/images/loanservices.png",
  },
  {
    title: "Credit Advisory",
    category: "Credit & Financial Guidance",
    description:
      "A finance support solution built to guide clients toward suitable credit options based on their needs, eligibility, and financial goals.",
    tools:
      "Credit Guidance, Eligibility Support, Financial Consultation, Tailored Solutions, Client Assistance",
    image: "/images/creditadvisory.png",
  },
  {
    title: "Banking Support",
    category: "Client Banking Assistance",
    description:
      "A support-driven solution that helps clients throughout the banking process with proper coordination, clear guidance, and reliable end-to-end assistance.",
    tools:
      "Bank Coordination, Documentation Help, Overdraft Support, Smooth Processing, Reliable Service",
    image: "/images/banking-support.png",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>

          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>

                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">{project.category}</p>

                        <div className="carousel-tools">
                          <span className="tools-label">Overview</span>
                          <p>{project.description}</p>
                        </div>

                        <div className="carousel-tools">
                          <span className="tools-label">Services & Features</span>
                          <p>{project.tools}</p>
                        </div>
                      </div>
                    </div>

                    <div className="carousel-image-wrapper">
                      <WorkImage image={project.image} alt={project.title} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${
                  index === currentIndex ? "carousel-dot-active" : ""
                }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;