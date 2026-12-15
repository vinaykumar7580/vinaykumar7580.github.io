import { FiDownload } from "react-icons/fi";
import { profile } from "../data";

/** Opens the resume in a new tab (the link itself) and downloads a copy at the same time. */
export default function ResumeLink({ className, onClick }) {
  const download = () => {
    const a = document.createElement("a");
    a.href = profile.resume;
    a.download = profile.resume.split("/").pop();
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (onClick) onClick();
  };

  return (
    <a href={profile.resume} target="_blank" rel="noreferrer" className={className} onClick={download}>
      <FiDownload /> Resume
    </a>
  );
}
