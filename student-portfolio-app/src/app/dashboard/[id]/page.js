"use client";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";

export default function ProjectPage() {
  const params = useParams();
  const { id } = params;

  const [project, setProject] = useState(null);
  const [taskInput, setTaskInput] = useState("");
  const [taskDescription, setTaskDescription]= useState("")

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("projects")) || [];
    const foundProject = saved.find((p) => p.id.toString() === id);
    setProject(foundProject);
  }, [id]);

  function addTask() {
    if (!taskInput.trim()) return;

    const updatedProjects =
      JSON.parse(localStorage.getItem("projects")) || [];

    const newProjects = updatedProjects.map((p) => {
      if (p.id.toString() === id) {
        const updatedTasks = [
          ...(p.tasks || []),
          {
            id: Date.now(),
            title: taskInput,
            description: taskDescription,
            completed: false,
          },
        ];

        const progress = Math.round(
          (updatedTasks.filter((t) => t.completed).length /
            updatedTasks.length) *
            100
        );

        return { ...p, tasks: updatedTasks, progress };
      }
      return p;
    });

    localStorage.setItem("projects", JSON.stringify(newProjects));
    setProject(newProjects.find((p) => p.id.toString() === id));
    setTaskInput("");
    setTaskDescription("")
  }

  function toggleTask(taskId) {
    const updatedProjects =
      JSON.parse(localStorage.getItem("projects")) || [];

    const newProjects = updatedProjects.map((p) => {
      if (p.id.toString() === id) {
        const updatedTasks = p.tasks.map((t) =>
          t.id === taskId
            ? { ...t, completed: !t.completed }
            : t
        );

        const progress = Math.round(
          (updatedTasks.filter((t) => t.completed).length /
            updatedTasks.length) *
            100
        );

        return { ...p, tasks: updatedTasks, progress };
      }
      return p;
    });

    localStorage.setItem("projects", JSON.stringify(newProjects));
    setProject(newProjects.find((p) => p.id.toString() === id));
  }

  if (!project) return <div className="p-8">Loading...</div>;

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">
          {project.name}
        </h1>

        {/* Add Task */}
        <div className="space-y-4 mb-8">
          <input
            type="text"
            placeholder="Task title..."
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700"
          />
          <textarea
          placeholder="Task description..."
          value={taskDescription}
          onChange={(e)=> setTaskDescription(e.target.value)}
          className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700"
          />
          <button
            onClick={addTask}
            className="px-4 py-2 bg-blue-600 rounded-lg"
          >
            Add Task
          </button>
        </div>

        {/* Task List */}
<div className="space-y-4">
  {project.tasks?.map((task) => (
    <div
      key={task.id}
      className="flex items-start gap-4 bg-slate-900 p-4 rounded-lg"
    >
      {/* Checkbox */}
      <button
        onClick={() => toggleTask(task.id)}
        className={`w-5 h-5 rounded-full border flex items-center justify-center mt-1 ${
          task.completed
            ? "bg-green-500 border-green-500"
            : "border-gray-500"
        }`}
      >
        {task.completed && (
          <div className="w-2 h-2 bg-white rounded-full"></div>
        )}
      </button>

      {/* Task Content */}
      <div className="flex-1">
        <h4
          className={`font-semibold ${
            task.completed
              ? "line-through text-green-400"
              : ""
          }`}
        >
          {task.title}
        </h4>

        {task.description && (
          <p className="text-sm text-slate-400 mt-1">
            {task.description}
          </p>
        )}
      </div>
    </div>
  ))}
</div>
    </div>
    </main>
    );
    }
  
