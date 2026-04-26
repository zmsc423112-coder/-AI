export type Category = 'Text' | 'Image' | 'Audio' | 'Video' | 'Workflow' | 'SideHustle';

export interface Tutorial {
  id: string;
  title: string;
  description: string;
  category: Category;
  difficulty: 'Beginner' | 'Intermediate';
  steps: string[];
  tools: string[];
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
