 import {
   DndContext,
   closestCenter,
   KeyboardSensor,
   PointerSensor,
   useSensor,
   useSensors,
   DragEndEvent,
 } from '@dnd-kit/core';
 import {
   SortableContext,
   sortableKeyboardCoordinates,
   verticalListSortingStrategy,
 } from '@dnd-kit/sortable';
 import { Task } from '@/types/task';
 import { TaskItem } from './TaskItem';
 
 interface TaskListProps {
   tasks: Task[];
   onReorder: (activeId: string, overId: string) => void;
   onToggleComplete: (id: string) => void;
   onEdit: (task: Task) => void;
   onDelete: (id: string) => void;
 }
 
 export function TaskList({
   tasks,
   onReorder,
   onToggleComplete,
   onEdit,
   onDelete,
 }: TaskListProps) {
   const sensors = useSensors(
     useSensor(PointerSensor, {
       activationConstraint: {
         distance: 8,
       },
     }),
     useSensor(KeyboardSensor, {
       coordinateGetter: sortableKeyboardCoordinates,
     })
   );
 
   function handleDragEnd(event: DragEndEvent) {
     const { active, over } = event;
 
     if (over && active.id !== over.id) {
       onReorder(active.id as string, over.id as string);
     }
   }
 
   if (tasks.length === 0) {
     return (
       <div className="flex flex-col items-center justify-center py-16 text-center">
         <div className="rounded-full bg-muted p-4 mb-4">
           <svg
             className="h-8 w-8 text-muted-foreground"
             fill="none"
             viewBox="0 0 24 24"
             stroke="currentColor"
           >
             <path
               strokeLinecap="round"
               strokeLinejoin="round"
               strokeWidth={1.5}
               d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
             />
           </svg>
         </div>
         <h3 className="text-lg font-medium text-foreground">No tasks yet</h3>
         <p className="text-sm text-muted-foreground mt-1">
           Add your first task to get started
         </p>
       </div>
     );
   }
 
   return (
     <DndContext
       sensors={sensors}
       collisionDetection={closestCenter}
       onDragEnd={handleDragEnd}
     >
       <SortableContext items={tasks} strategy={verticalListSortingStrategy}>
         <div className="space-y-2">
           {tasks.map((task) => (
             <TaskItem
               key={task.id}
               task={task}
               onToggleComplete={onToggleComplete}
               onEdit={onEdit}
               onDelete={onDelete}
             />
           ))}
         </div>
       </SortableContext>
     </DndContext>
   );
 }