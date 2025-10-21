export interface Footnote {
  id?: number;
  content: string;
}

export interface PaperImage {
  id: string;
  url: string;
  alt: string;
  caption?: string;
}

export interface Paper {
  id: string;
  title: string;
  author: string;
  abstract?: string;
  content: string;
  publishedDate: string;
  updatedDate?: string;
  thumbnail?: string;
  images?: PaperImage[];
  footnotes?: Footnote[];
  tags?: string[];
  slug: string;
}

export interface PaperCardProps {
  paper: Paper;
  searchQuery?: string;
}

export interface PaperDetailProps {
  paper: Paper;
  searchQuery?: string;
}