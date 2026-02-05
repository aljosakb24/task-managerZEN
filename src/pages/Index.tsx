import { useState, useMemo } from 'react';
import { useTasks } from '@/hooks/useTasks';
import { Task, Priority } from '@/types/task';
import { TaskList } from '@/components/tasks/TaskList';
import { AddTaskForm } from '@/components/tasks/AddTaskForm';
import { EditTaskPanel } from '@/components/tasks/EditTaskPanel';
import { TaskFilters, SortOption, FilterStatus } from '@/components/tasks/TaskFilters';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

const Index = () => {
  const { tasks, addTask, updateTask, deleteTask, toggleComplete, reorderTasks } = useTasks();
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('custom');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [filterPriority, setFilterPriority] = useState<Priority | 'all'>('all');

  const filteredAndSortedTasks = useMemo(() => {
    let result = [...tasks];

    // Filter by status
    if (filterStatus === 'active') {
      result = result.filter((t) => !t.completed);
    } else if (filterStatus === 'completed') {
      result = result.filter((t) => t.completed);
    }

    // Filter by priority
    if (filterPriority !== 'all') {
      result = result.filter((t) => t.priority === filterPriority);
    }

    // Sort
    if (sortBy === 'dueDate') {
      result.sort((a, b) => {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      });
    } else if (sortBy === 'priority') {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      result.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    }

    return result;
  }, [tasks, filterStatus, filterPriority, sortBy]);

  const handleConfirmDelete = () => {
    if (deletingTaskId) {
      deleteTask(deletingTaskId);
      setDeletingTaskId(null);
    }
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-1">Task Manager</h1>
          <p className="text-muted-foreground">
            {tasks.length === 0
              ? 'Start organizing your tasks'
              : `${completedCount} of ${tasks.length} tasks completed`}
          </p>
        </header>

        <div className="space-y-6">
          <AddTaskForm onAdd={addTask} />

          <TaskFilters
            sortBy={sortBy}
            onSortChange={setSortBy}
            filterStatus={filterStatus}
            onFilterStatusChange={setFilterStatus}
            filterPriority={filterPriority}
            onFilterPriorityChange={setFilterPriority}
          />

          <TaskList
            tasks={filteredAndSortedTasks}
            onReorder={reorderTasks}
            onToggleComplete={toggleComplete}
            onEdit={setEditingTask}
            onDelete={setDeletingTaskId}
          />
        </div>
      </div>

      <EditTaskPanel
        task={editingTask}
        onSave={updateTask}
        onClose={() => setEditingTask(null)}
      />

      <AlertDialog open={!!deletingTaskId} onOpenChange={() => setDeletingTaskId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Task</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this task? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Index;
