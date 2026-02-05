 import { useSortable } from '@dnd-kit/sortable';
 import { CSS } from '@dnd-kit/utilities';
 import { GripVertical, Calendar, Trash2, Pencil } from 'lucide-react';
 import { format } from 'date-fns';
 import { Task } from '@/types/task';
 import { Checkbox } from '@/components/ui/checkbox';
 import { Badge } from '@/components/ui/badge';
 import { Button } from '@/components/ui/button';
 import { cn } from '@/lib/utils';
 
 interface TaskItemProps {
   task: Task;
   onToggleComplete: (id: string) => void;
   onEdit: (task: Task) => void;
   onDelete: (id: string) => void;
 }
 
 const priorityColors = {
   high: 'bg-priority-high',
   medium: 'bg-priority-medium',
   low: 'bg-priority-low',
 };
 
 export function TaskItem({ task, onToggleComplete, onEdit, onDelete }: TaskItemProps) {
   const {
     attributes,
     listeners,
     setNodeRef,
     transform,
     transition,
     isDragging,
   } = useSortable({ id: task.id });
 
   const style = {
     transform: CSS.Transform.toString(transform),
     transition,
   };
 
   return (
     <div
       ref={setNodeRef}
       style={style}
       className={cn(
         'group flex items-start gap-3 rounded-lg border border-border bg-card p-4 transition-all duration-200',
         'hover:border-primary/30 hover:bg-card/80',
         isDragging && 'opacity-50 shadow-lg shadow-primary/10',
         task.completed && 'opacity-60'
       )}
     >
       <button
         {...attributes}
         {...listeners}
         className="mt-1 cursor-grab text-muted-foreground hover:text-foreground active:cursor-grabbing"
       >
         <GripVertical className="h-5 w-5" />
       </button>
 
       <Checkbox
         checked={task.completed}
         onCheckedChange={() => onToggleComplete(task.id)}
         className="mt-1"
       />
 
       <div className="flex-1 min-w-0">
         <div className="flex items-start justify-between gap-2">
           <h3
             className={cn(
               'font-medium text-foreground',
               task.completed && 'line-through text-muted-foreground'
             )}
           >
             {task.title}
           </h3>
           <div
             className={cn(
               'h-2 w-2 rounded-full shrink-0 mt-2',
               priorityColors[task.priority]
             )}
             title={`${task.priority} priority`}
           />
         </div>
 
         {task.description && (
           <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
             {task.description}
           </p>
         )}
 
         <div className="mt-2 flex flex-wrap items-center gap-2">
           {task.dueDate && (
             <div className="flex items-center gap-1 text-xs text-muted-foreground">
               <Calendar className="h-3 w-3" />
               {format(new Date(task.dueDate), 'MMM d, yyyy')}
             </div>
           )}
           {task.labels.map((label) => (
             <Badge
               key={label}
               variant="secondary"
               className="text-xs px-2 py-0"
             >
               {label}
             </Badge>
           ))}
         </div>
       </div>
 
       <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
         <Button
           variant="ghost"
           size="icon"
           className="h-8 w-8 text-muted-foreground hover:text-foreground"
           onClick={() => onEdit(task)}
         >
           <Pencil className="h-4 w-4" />
         </Button>
         <Button
           variant="ghost"
           size="icon"
           className="h-8 w-8 text-muted-foreground hover:text-destructive"
           onClick={() => onDelete(task.id)}
         >
           <Trash2 className="h-4 w-4" />
         </Button>
       </div>
     </div>
   );
 }