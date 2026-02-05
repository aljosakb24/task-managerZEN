 import { useCallback } from 'react';
 import { useLocalStorage } from './useLocalStorage';
 import { Task, Priority } from '@/types/task';
 
 const STORAGE_KEY = 'task-manager-tasks';
 
 export function useTasks() {
   const [tasks, setTasks] = useLocalStorage<Task[]>(STORAGE_KEY, []);
 
   const addTask = useCallback((
     title: string,
     description: string = '',
     priority: Priority = 'medium',
     dueDate: string | null = null,
     labels: string[] = []
   ) => {
     const newTask: Task = {
       id: crypto.randomUUID(),
       title,
       description,
       dueDate,
       priority,
       labels,
       completed: false,
       order: tasks.length,
       createdAt: new Date().toISOString(),
     };
     setTasks((prev) => [...prev, newTask]);
     return newTask;
   }, [tasks.length, setTasks]);
 
   const updateTask = useCallback((id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) => {
     setTasks((prev) => prev.map((task) => 
       task.id === id ? { ...task, ...updates } : task
     ));
   }, [setTasks]);
 
   const deleteTask = useCallback((id: string) => {
     setTasks((prev) => prev.filter((task) => task.id !== id));
   }, [setTasks]);
 
   const toggleComplete = useCallback((id: string) => {
     setTasks((prev) => prev.map((task) =>
       task.id === id ? { ...task, completed: !task.completed } : task
     ));
   }, [setTasks]);
 
   const reorderTasks = useCallback((activeId: string, overId: string) => {
     setTasks((prev) => {
       const oldIndex = prev.findIndex((t) => t.id === activeId);
       const newIndex = prev.findIndex((t) => t.id === overId);
       
       if (oldIndex === -1 || newIndex === -1) return prev;
       
       const newTasks = [...prev];
       const [movedTask] = newTasks.splice(oldIndex, 1);
       newTasks.splice(newIndex, 0, movedTask);
       
       return newTasks.map((task, index) => ({ ...task, order: index }));
     });
   }, [setTasks]);
 
   return {
     tasks,
     addTask,
     updateTask,
     deleteTask,
     toggleComplete,
     reorderTasks,
   };
 }