import { LuExternalLink } from "react-icons/lu";
import { FaGithub } from "react-icons/fa6";

/** Small round buttons for a project's live site and code. Hidden when the URL is empty. */
export default function ProjectLinks({ project }) {
  if (!project.liveUrl && !project.githubUrl) return null;
  return (
    <>
      {project.liveUrl && (
        <a
          className="plink"
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          aria-label={`Open the live ${project.name} website`}
          title="Live site"
        >
          <LuExternalLink aria-hidden="true" />
        </a>
      )}
      {project.githubUrl && (
        <a
          className="plink"
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          aria-label={`View the ${project.name} code on GitHub`}
          title="Code on GitHub"
        >
          <FaGithub aria-hidden="true" />
        </a>
      )}
    </>
  );
}
