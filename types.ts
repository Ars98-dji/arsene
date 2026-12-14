// types.ts
export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  longDescription: string;
  tags: string[];
  thumbnail: string;
  screenshots: string[];
  url?: string; // empty while the project is not online yet
  designUrl?: string;
}

export interface Skill {
  name: string;
  level: string;
  icon: string;
  description: string;
  techs: string[];
}
