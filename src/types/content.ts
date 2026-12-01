export type Technology = {
  id: string;
  name: string;
  description: string;
  url: string;
  icon?: string;
  mark?: string;
};

export type StudyReference = {
  topic: string;
  title: string;
  publisher: string;
  url: string;
};

export type ProjectPreviewImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  type: string;
  status: string;
  role: string;
  year: number;
  summary: string;
  repository: string;
  technologies: readonly string[];
  preview?: ProjectPreviewImage;
};
