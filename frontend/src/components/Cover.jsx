// Project artwork, filling its frame and easing in on hover
const Cover = ({ project }) => (
  <img
    src={project.image}
    alt={`${project.title}, a ${project.category} project by Furqan Abbas`}
    loading="lazy"
    className="h-full w-full object-cover object-top transition-transform duration-1000 group-hover:scale-105"
  />
)

export default Cover
