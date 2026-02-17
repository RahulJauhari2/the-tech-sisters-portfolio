
export interface Achievement {
  title: string;
  year: string;
  description: string;
  icon: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: 'DSA' | 'Web' | 'System' | 'AI' | 'Data';
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  image: string;
}

export interface Message {
  role: 'user' | 'model' | 'system';
  content: string;
}
