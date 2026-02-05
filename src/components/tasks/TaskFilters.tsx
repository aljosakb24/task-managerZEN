 import { Priority } from '@/types/task';
 import { Button } from '@/components/ui/button';
 import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
 } from '@/components/ui/select';
 
 export type SortOption = 'custom' | 'dueDate' | 'priority';
 export type FilterStatus = 'all' | 'active' | 'completed';
 
 interface TaskFiltersProps {
   sortBy: SortOption;
   onSortChange: (sort: SortOption) => void;
   filterStatus: FilterStatus;
   onFilterStatusChange: (status: FilterStatus) => void;
   filterPriority: Priority | 'all';
   onFilterPriorityChange: (priority: Priority | 'all') => void;
 }
 
 export function TaskFilters({
   sortBy,
   onSortChange,
   filterStatus,
   onFilterStatusChange,
   filterPriority,
   onFilterPriorityChange,
 }: TaskFiltersProps) {
   return (
     <div className="flex flex-wrap items-center gap-3">
       <div className="flex items-center gap-2">
         <span className="text-sm text-muted-foreground">Sort:</span>
         <Select value={sortBy} onValueChange={(v) => onSortChange(v as SortOption)}>
           <SelectTrigger className="w-[130px] bg-secondary border-border h-9">
             <SelectValue />
           </SelectTrigger>
           <SelectContent>
             <SelectItem value="custom">Custom</SelectItem>
             <SelectItem value="dueDate">Due Date</SelectItem>
             <SelectItem value="priority">Priority</SelectItem>
           </SelectContent>
         </Select>
       </div>
 
       <div className="flex items-center gap-1 bg-secondary rounded-lg p-1">
         {(['all', 'active', 'completed'] as FilterStatus[]).map((status) => (
           <Button
             key={status}
             variant={filterStatus === status ? 'default' : 'ghost'}
             size="sm"
             className="h-7 px-3 text-xs capitalize"
             onClick={() => onFilterStatusChange(status)}
           >
             {status}
           </Button>
         ))}
       </div>
 
       <Select
         value={filterPriority}
         onValueChange={(v) => onFilterPriorityChange(v as Priority | 'all')}
       >
         <SelectTrigger className="w-[120px] bg-secondary border-border h-9">
           <SelectValue placeholder="Priority" />
         </SelectTrigger>
         <SelectContent>
           <SelectItem value="all">All Priority</SelectItem>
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
   );
 }