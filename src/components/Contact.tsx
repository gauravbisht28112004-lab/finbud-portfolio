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
                href="mailto:gauravbisht28112004@gmail.com"
                data-cursor="disable"
              >
                gauravbisht28112004@gmail.com
              </a>
            </p>

            <h4>Education</h4>
            <p>BTech in Computer Science (AIML)</p>

            <h4>Phone</h4>
            <p>+91 9368147856</p>

            <h4>Availability</h4>
            <p>Open to Opportunities</p>
          </div>

          {/* Social Section */}
          <div className="contact-box">
            <h4>Social</h4>

            <a
              href="https://github.com/gauravbisht28112004-lab"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>

            <a
              href="https://www.linkedin.com/in/gaurav-bisht-11971826a"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>

            <a
              href="https://www.instagram.com/gauravvv_0506"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>

            <a
              href="https://wa.me/919368147856"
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
              Designed and Developed <br /> by <span>Gaurav Bisht</span>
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