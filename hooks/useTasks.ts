import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@tasklist/tasks"

export type Task = {
    id: string;
    title: string;
    done: boolean;
}

export type Filter = "all" | "active" | "done";

export function useTasks() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loaded, setLoaded] = useState<boolean>(false);
    const [taskToDelete, setTaskToDelete] = useState<string | null>(null);

    useEffect(() => {
        const load = async () => {
            try {
                const raw = await AsyncStorage.getItem(STORAGE_KEY);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    setTasks(parsed);
                }
            }
            catch (e) {
                console.log("Помилка читання", e);
            }
        };
        load();
    }, []);

    useEffect(() => {
        if (!loaded) return;
        saveNow();
        setLoaded(true);
    }, [tasks, loaded]);

    const saveNow = async () => {
        try {
            const raw = JSON.stringify(tasks);
            await AsyncStorage.setItem(STORAGE_KEY, raw);
            console.log("Збережено", raw);
        }
        catch (e) {
            console.log("Помилка збререження: ", e);
        }
    };

    const addTask = (name: string) => {

        const task: Task = {
            id: Date.now().toString(),
            title: name,
            done: false
        }

        setTasks(prev => [...prev, task]);
    };

    const deleteTask = (id: string) => {

        setTasks(prev => prev.filter(task => task.id !== id));
        setTaskToDelete(null);
    };


    const toggleTask = (id: string) => {
        setTasks(prev => prev.map(task => task.id === id ? { ...task, done: !task.done } : task));
    };

    const filterTasks = (tasks: Task[], filter: Filter): Task[] => {
        if (filter === "active") return tasks.filter(t => !t.done);
        if (filter === "done") return tasks.filter(t => t.done);
        return tasks;
    };
    return { tasks, taskToDelete, addTask, deleteTask, setTaskToDelete, toggleTask, filterTasks };
}