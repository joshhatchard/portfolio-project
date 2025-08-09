import ProjectCard from './ProjectCard';

const projects = [
  {
    title: 'Portfolio Website',
    description: 'A clean and modern portfolio built with React and Tailwind CSS.',
    link: 'https://your-portfolio-link.com',
  },
  {
    title: 'Redesign Case Study',
    description: 'A detailed case study of a website redesign project.',
    link: 'https://case-study-link.com',
  },
  // Add more projects here
];

export default function Projects() {
  return (
    <section id="projects" className="mt-12 grid gap-6 grid-cols-1 md:grid-cols-2">
      {projects.map((project, index) => (
        <ProjectCard
          key={index}
          title={project.title}
          description={project.description}
          link={project.link}
        />
      ))}
    </section>
  );
}