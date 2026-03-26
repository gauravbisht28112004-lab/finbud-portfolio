import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          What I <span>Do</span>
          <br /> Services
        </h2>

        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          {/* 1. Loan Services */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Loan Services</h4>
                <h5>Personal & Business Loans</h5>
              </div>
            </div>
            <p>
              Providing assistance to individuals and businesses in securing
              personal and business loans through trusted banking partners and NBFC's.
              Focused on simplifying the process with smooth documentation,
              quick approvals, and reliable support.
            </p>
          </div>

          {/* 2. Financial Solutions */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Financial Solutions</h4>
                <h5>Loan & Overdraft Support</h5>
              </div>
            </div>
            <p>
              Offering loan and overdraft solutions by connecting clients with
              banks and NBFC's based on their financial needs. Ensuring a seamless
              experience with expert guidance, efficient processing, and
              tailored credit solutions.
            </p>
          </div>

          {/* 3. Credit Consulting */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Credit Consulting</h4>
                <h5>Eligibility & Guidance</h5>
              </div>
            </div>
            <p>
              Helping clients understand their financial position and choose the
              right credit options. Providing guidance on eligibility,
              documentation, and improving chances of approval for various
              financial products.
            </p>
          </div>

          {/* 4. Banking Support */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Banking Support</h4>
                <h5>End-to-End Assistance</h5>
              </div>
            </div>
            <p>
              Assisting clients throughout the entire banking process and NBFC's, from
              application to approval. Ensuring proper coordination with banks and NBFC's,
              accurate documentation, and a smooth, hassle-free experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;