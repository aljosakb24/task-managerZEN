 import { useState } from 'react';
 import { Plus } from 'lucide-react';
 import { Input } from '@/components/ui/input';
 import { Button } from '@/components/ui/button';
 import { Priority } from '@/types/task';
 
 interface AddTaskFormProps {
   onAdd: (title: string, description: string, priority: Priority, dueDate: string | null, labels: string[]) => void;
 }
 
 export function AddTaskForm({ onAdd }: AddTaskFormProps) {
   const [title, setTitle] = useState('');
 
   const handleSubmit = (e: React.FormEvent) => {
     e.preventDefault();
     if (!title.trim()) return;
     
     onAdd(title.trim(), '', 'medium', null, []);
     setTitle('');
   };
 
   return (
     <form onSubmit={handleSubmit} className="flex gap-2">
       <Input
         value={title}
         onChange={(e) => setTitle(e.target.value)}
         placeholder="Add a new task..."
         className="flex-1 bg-secondary border-border placeholder:text-muted-foreground"
       />
       <Button type="submit" disabled={!title.trim()}>
         <Plus className="h-4 w-4 mr-1" />
         Add
       </Button>
     </form>
   );
 }