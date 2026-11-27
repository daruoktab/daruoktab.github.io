import { achievements } from '$lib/data/achievements';
import { error } from '@sveltejs/kit';
import { publications } from '$lib/data/publications';
import { projects } from '$lib/data/projects';
import type { EntryGenerator, PageServerLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => [
  { path: '' },
  { path: 'projects' },
  { path: 'certificates' },
  ...achievements.map((item) => ({ path: `achievements/${item.id}` })),
  ...publications.map((item) => ({ path: `publications/${item.id}` })),
  ...projects.map((item) => ({ path: `projects/${item.id}` })),
];

export const load: PageServerLoad = ({ params }) => {
  const path = params.path ?? '';
  const sections = {
    '': {
      menu: 'Home',
      title: 'Daru Okta Buana - AI/ML Engineer',
      description:
        'Daru Okta Buana is an AI/ML Engineer specializing in artificial intelligence, machine learning models, RAG pipelines, and deep learning. Explore projects in scaling AI models.',
    },
    projects: {
      menu: 'Projects',
      title: 'Projects | Daru Okta Buana',
      description:
        'Explore Generative AI, Large Language Model (LLM), Multimodal RAG, Document Extraction, and Backend API projects by Daru Okta Buana.',
    },
    certificates: {
      menu: 'Certificates',
      title: 'Certificates | Daru Okta Buana',
      description:
        'Professional certifications and titles earned by Daru Okta Buana, including DataCamp AI Engineer Associate, IBM AI Product Manager, TensorFlow DCML, and FIDE Candidate Master (CM).',
    },
  } as const;
  if (Object.hasOwn(sections, path)) {
    return {
      ...sections[path as keyof typeof sections],
      project: null,
      achievement: null,
      publication: null,
      canonical: `https://daruoktab.dev/${path}`,
    };
  }
  const achievement = achievements.find((item) => path === `achievements/${item.id}`);
  if (achievement)
    return {
      menu: 'Home' as const,
      title: `${achievement.projectName} — ${achievement.title} | Daru Okta Buana`,
      description: achievement.summary,
      project: null,
      achievement,
      publication: null,
      canonical: `https://daruoktab.dev/${path}`,
    };
  const project = projects.find((item) => path === `projects/${item.id}`);
  const publication = publications.find((item) => path === `publications/${item.id}`);
  if (publication)
    return {
      menu: 'Home' as const,
      title: `${publication.title} | Daru Okta Buana`,
      description: publication.description,
      project: null,
      achievement: null,
      publication,
      canonical: `https://daruoktab.dev/${path}`,
    };
  if (!project) error(404, 'Page not found');
  return {
    menu: 'Projects' as const,
    title: `${project.title} | Daru Okta Buana`,
    description: project.description,
    project,
    achievement: null,
    publication: null,
    canonical: `https://daruoktab.dev/${path}`,
  };
};
