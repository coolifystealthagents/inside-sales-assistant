export type BatchBlog = {
  slug: string; title: string; category: string; focus: string;
  publishedAt: string; thumbnail: string; readTime: string;
  sections: { heading: string; paragraphs: string[] }[];
};
export type BatchResearch = {
  slug: string; title: string; cluster: string; question: string;
  publishedAt: string; thumbnail: string;
  sections: { heading: string; paragraphs: string[] }[];
  sources: { label: string; url: string }[];
};
