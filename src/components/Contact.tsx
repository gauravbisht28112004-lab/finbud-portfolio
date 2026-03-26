import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>

        <div className="contact-flex">
          {/* Left Section */}
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a
                href="mailto:akash@finbudfinancial.com"
                data-cursor="disable"
              >
                akash@finbudfinancial.com
              </a>
            </p>

            <h4>Phone</h4>
            <p>+91 9540303660</p>

            <h4>Availability</h4>
            <p>Open 24/7</p>
          </div>

          {/* Social Section */}
          <div className="contact-box">
            <h4>Social</h4>

            <a
              href="https://www.linkedin.com/in/finbud-financial-6912593b8?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>

            <a
              href="https://www.instagram.com/finbud_financial"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>

            <a
              href="https://wa.me/919540303660"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              WhatsApp <MdArrowOutward />
            </a>
          </div>

          {/* Footer Section */}
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>FinBud Financial</span>
            </h2>

            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;