 import { useState, useEffect } from 'react';
 import { format } from 'date-fns';
 import { CalendarIcon, X } from 'lucide-react';
 import { Task, Priority, DEFAULT_LABELS } from '@/types/task';
 import { Button } from '@/components/ui/button';
 import { Input } from '@/components/ui/input';
 import { Textarea } from '@/components/ui/textarea';
 import { Calendar } from '@/components/ui/calendar';
 import {
   Popover,
   PopoverContent,
   PopoverTrigger,
 } from '@/components/ui/popover';
 import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
 } from '@/components/ui/select';
 import { Badge } from '@/components/ui/badge';
 import { cn } from '@/lib/utils';
 
 interface EditTaskPanelProps {
   task: Task | null;
   onSave: (id: string, updates: Partial<Task>) => void;
   onClose: () => void;
 }
 
 export function EditTaskPanel({ task, onSave, onClose }: EditTaskPanelProps) {
   const [title, setTitle] = useState('');
   const [description, setDescription] = useState('');
   const [priority, setPriority] = useState<Priority>('medium');
   const [dueDate, setDueDate] = useState<Date | undefined>();
   const [labels, setLabels] = useState<string[]>([]);
 
   useEffect(() => {
     if (task) {
       setTitle(task.title);
       setDescription(task.description);
       setPriority(task.priority);
       setDueDate(task.dueDate ? new Date(task.dueDate) : undefined);
       setLabels(task.labels);
     }
   }, [task]);
 
   if (!task) return null;
 
   const handleSave = () => {
     onSave(task.id, {
       title,
       description,
       priority,
       dueDate: dueDate ? dueDate.toISOString() : null,
       labels,
     });
     onClose();
   };
 
   const toggleLabel = (label: string) => {
     setLabels((prev) =>
       prev.includes(label)
         ? prev.filter((l) => l !== label)
         : [...prev, label]
     );
   };
 
   return (
     <div className="fixed inset-y-0 right-0 w-full max-w-md bg-card border-l border-border shadow-2xl z-50 animate-slide-in-right">
       <div className="flex flex-col h-full">
         <div className="flex items-center justify-between p-4 border-b border-border">
           <h2 className="text-lg font-semibold text-foreground">Edit Task</h2>
           <Button variant="ghost" size="icon" onClick={onClose}>
             <X className="h-5 w-5" />
           </Button>
         </div>
 
         <div className="flex-1 overflow-y-auto p-4 space-y-4">
           <div>
             <label className="text-sm font-medium text-foreground mb-1.5 block">
               Title
             </label>
             <Input
               value={title}
               onChange={(e) => setTitle(e.target.value)}
               className="bg-secondary border-border"
             />
           </div>
 
           <div>
             <label className="text-sm font-medium text-foreground mb-1.5 block">
               Description
             </label>
             <Textarea
               value={description}
               onChange={(e) => setDescription(e.target.value)}
               placeholder="Add a description..."
               className="bg-secondary border-border min-h-[100px]"
             />
           </div>
 
           <div>
             <label className="text-sm font-medium text-foreground mb-1.5 block">
               Priority
             </label>
             <Select value={priority} onValueChange={(v) => setPriority(v as Priority)}>
               <SelectTrigger className="bg-secondary border-border">
                 <SelectValue />
               </SelectTrigger>
               <SelectContent>
                 <SelectItem value="high">
                   <span className="flex items-center gap-2">
                     <span className="h-2 w-2 rounded-full bg-priority-high" />
                     High
                   </span>
                 </SelectItem>
                 <SelectItem value="medium">
                   <span className="flex items-center gap-2">
                     <span className="h-2 w-2 rounded-full bg-priority-medium" />
                     Medium
                   </span>
                 </SelectItem>
                 <SelectItem value="low">
                   <span className="flex items-center gap-2">
                     <span className="h-2 w-2 rounded-full bg-priority-low" />
                     Low
                   </span>
                 </SelectItem>
               </SelectContent>
             </Select>
           </div>
 
           <div>
             <label className="text-sm font-medium text-foreground mb-1.5 block">
               Due Date
             </label>
             <Popover>
               <PopoverTrigger asChild>
                 <Button
                   variant="outline"
                   className={cn(
                     'w-full justify-start text-left font-normal bg-secondary border-border',
                     !dueDate && 'text-muted-foreground'
                   )}
                 >
                   <CalendarIcon className="mr-2 h-4 w-4" />
                   {dueDate ? format(dueDate, 'PPP') : <span>Pick a date</span>}
                 </Button>
               </PopoverTrigger>
               <PopoverContent className="w-auto p-0" align="start">
                 <Calendar
                   mode="single"
                   selected={dueDate}
                   onSelect={setDueDate}
                   initialFocus
                   className="pointer-events-auto"
                 />
               </PopoverContent>
             </Popover>
             {dueDate && (
               <Button
                 variant="ghost"
                 size="sm"
                 className="mt-1 text-muted-foreground"
                 onClick={() => setDueDate(undefined)}
               >
                 Clear date
               </Button>
             )}
           </div>
 
           <div>
             <label className="text-sm font-medium text-foreground mb-1.5 block">
               Labels
             </label>
             <div className="flex flex-wrap gap-2">
               {DEFAULT_LABELS.map((label) => (
                 <Badge
                   key={label}
                   variant={labels.includes(label) ? 'default' : 'outline'}
                   className="cursor-pointer transition-colors"
                   onClick={() => toggleLabel(label)}
                 >
                   {label}
                 </Badge>
               ))}
             </div>
           </div>
         </div>
 
         <div className="p-4 border-t border-border">
           <Button onClick={handleSave} className="w-full">
             Save Changes
           </Button>
         </div>
       </div>
     </div>
   );
 }