import data from "./published-service-data.json";
export type ServiceBrief = {
  title: string;
  group: string;
  existing: boolean;
  guide?: {
    audience: string;
    inputs: string[];
    quality: string[];
    scenario: { title: string; description: string };
    related: string[];
  };
  intro: string;
  workflow: { title: string; description: string }[];
  example: string;
  deliverable: string;
  owner: string;
  photo: string;
  alt: string;
  start: string;
  questions: { question: string; answer: string }[];
};
export const serviceBriefs: Record<string, ServiceBrief> = data;
export const publishedSlugs = Object.keys(serviceBriefs).filter((slug) => !serviceBriefs[slug].existing);
