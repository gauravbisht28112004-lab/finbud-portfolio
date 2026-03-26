import { useState } from "react";
import { MdArrowOutward } from "react-icons/md";

interface Props {
  image: string;
  alt?: string;
  video?: string;
  link?: string;
}

const WorkImage = ({ image, alt, video, link }: Props) => {
  const [isVideo, setIsVideo] = useState(false);

  const handleMouseEnter = () => {
    if (video) {
      setIsVideo(true);
    }
  };

  const handleMouseLeave = () => {
    setIsVideo(false);
  };

  const content = (
    <>
      {link && (
        <div className="work-link">
          <MdArrowOutward />
        </div>
      )}

      <img src={image} alt={alt || "Work Image"} />

      {video && isVideo && (
        <video src={video} autoPlay muted playsInline loop />
      )}
    </>
  );

  return (
    <div className="work-image">
      {link ? (
        <a
          className="work-image-in"
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="disable"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {content}
        </a>
      ) : (
        <div
          className="work-image-in"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          data-cursor="disable"
        >
          {content}
        </div>
      )}
    </div>
  );
};

export default WorkImage;