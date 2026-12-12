// Project artwork, filling its frame and easing in on hover
const Cover = ({ project }) => (
  <img
    src={project.image}
    alt=""
    loading="lazy"
    className="h-full w-full object-cover object-top transition-transform duration-1000 group-hover:scale-105"
  />
)

export default Cover
