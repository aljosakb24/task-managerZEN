 export type Priority = 'high' | 'medium' | 'low';
 
 export interface Task {
   id: string;
   title: string;
   description: string;
   dueDate: string | null;
   priority: Priority;
   labels: string[];
   completed: boolean;
   order: number;
   createdAt: string;
 }
 
 export const DEFAULT_LABELS = ['Work', 'Personal', 'Urgent', 'Ideas'] as const;