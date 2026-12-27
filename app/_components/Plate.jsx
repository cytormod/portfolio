import { ViewTransition } from 'react';

// The shared name lets a creature grow from the field guide into its own page.
export default function Plate({ project, caption }) {
  return (
    <figure className="plate">
      <ViewTransition name={`beast-${project.slug}`}>
        <img src={`/creatures/${project.creature}.svg`} alt={project.alt} width="400" height="320" loading="lazy" />
      </ViewTransition>
      {caption && <figcaption>{project.beast}. {project.habit}</figcaption>}
    </figure>
  );
}
