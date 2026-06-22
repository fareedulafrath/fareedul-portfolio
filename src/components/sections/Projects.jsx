import SectionHeader from '../ui/SectionHeader';
import ProjectCard from '../ui/ProjectCard';
import { PROJECTS } from '../../data/projects';

const Projects = () => {
  const topFour = PROJECTS.slice(0, 4);
  const last = PROJECTS[4];

  return (
    <section id="projects" className="section-padding relative z-10">
      <div className="container-custom">
        <SectionHeader
          label="What I Build"
          title={<>5 <span className="gradient-text">AI Systems</span></>}
          subtitle="Every project solves a real-world problem — from banking security to smart city monitoring."
        />

        {/* 2 + 2 grid */}
        <div className="grid sm:grid-cols-2 gap-6 mb-6">
          {topFour.map((project, i) => (
            <ProjectCard key={project.id} project={project} delay={i * 0.1} />
          ))}
        </div>

        {/* Featured last project — full width */}
        <div className="grid grid-cols-1">
          <ProjectCard project={last} delay={0.4} featured />
        </div>
      </div>
    </section>
  );
};

export default Projects;
