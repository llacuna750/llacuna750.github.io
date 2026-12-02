import { projectsData } from '../data/portfolioData.js'

function Projects() {
  return (
    <section className="content-section" id="projects" aria-labelledby="projects-title">
      <div className="section-wrap">
        <h2 className="section-label" id="projects-title">Projects</h2>
        {projectsData.length > 0 ? (
          <div className="projects-list">
            {projectsData.map((project) => {
              const isExternalLink = /^https?:\/\//i.test(project.path)

              return (
                <article className="project-row" key={project.id}>
                  {project.previewImage && (
                    <div className="project-preview">
                      <div className="project-preview-frame">
                        <img
                          src={project.previewImage}
                          srcSet={project.previewSrcSet}
                          sizes={project.previewSizes}
                          alt={project.previewAlt}
                          width="1200"
                          height="600"
                          loading="lazy"
                          decoding="async"
                        />
                        <a
                          className="project-preview-open"
                          href={project.path}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} live site in a new tab`}
                        />
                      </div>
                      <p className="project-preview-note">
                        <span>Live page preview</span>
                      </p>
                    </div>
                  )}
                  <div className="project-row-content">
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <div className="project-tags">
                      {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                  </div>
                  {!project.previewImage && (
                    <a
                      href={project.path}
                      aria-label={
                        isExternalLink
                          ? 'Open ' + project.title + ' live demo in a new tab'
                          : 'Read the ' + project.title + ' case study'
                      }
                      target={isExternalLink ? '_blank' : undefined}
                      rel={isExternalLink ? 'noopener noreferrer' : undefined}
                    >
                      {isExternalLink ? 'Live demo' : 'Read case study'}
                    </a>
                  )}
                </article>
              )
            })}
          </div>
        ) : (
          <p className="empty-projects">No projects yet.</p>
        )}
      </div>
    </section>
  )
}

export default Projects
