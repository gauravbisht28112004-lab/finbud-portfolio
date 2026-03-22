import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>

        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          {/* V2 Retail */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend Developer</h4>
                <h5>V2 Retail</h5>
              </div>
              <h3>Sep 2025 - Nov 2025</h3>
            </div>
            <p>
              Worked as a Frontend Developer building responsive and
              user-friendly web interfaces. Developed reusable UI components
              using modern JavaScript frameworks and improved overall user
              experience and performance.
            </p>
          </div>

          {/* Finbud Financial */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer</h4>
                <h5>Finbud Financial</h5>
              </div>
              <h3>Jan 2026 - Present</h3>
            </div>
            <p>
              Currently working as a Full Stack Developer, building scalable and
              secure web applications. Handling both frontend and backend
              development, API integration, and delivering end-to-end solutions
              for financial platforms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;