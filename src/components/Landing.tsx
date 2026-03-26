import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <div className="landing-section" id="landingDiv">
      <div className="landing-container">
        <div className="landing-intro">
          <h2>Hello! I'm</h2>
          <h1>
            FinBud
            <br />
            <span>Financial</span>
          </h1>
        </div>

        <div className="landing-info">
          <h3>A Loan Expert</h3>

          <div className="landing-role-block">
            <h2 className="landing-info-h2">
              <span className="landing-h2-1">FINANCIAL</span>
            </h2>

            <h2 className="landing-info-h2 second-line">
              <span className="landing-h2-2">CONSULTANT</span>
            </h2>
          </div>
        </div>
      </div>

      {children}
    </div>
  );
};

export default Landing;