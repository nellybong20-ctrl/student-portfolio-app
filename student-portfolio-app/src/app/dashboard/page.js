"use client";
import Link from "next/link";
<Link
href="/dashboard"
className="text-sm text-blue-400 hover: underline mb-6 inline-block"
>
  Back to Dashboard

</Link>
import { useState, useEffect } from "react";

export default function Dashboard() {

  const [projects, setProjects] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("projects");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [input, setInput] = useState("");

  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      return saved ? saved : "dark";
    }
    return "dark";
  });

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);


  
  function addProject() {
    if (!input.trim()) return;

    const newProject = {
      id: Date.now(),
      name: input,
      createdAt: new Date().toLocaleDateString(),
      status:"Active",
      progress:0,
      tasks:[],
    };
     
    setProjects([...projects, newProject]);
    setInput("");
  } 
  function deleteProject(id) {
    if(!confirm("Are you sure you want to delete this project?")) return;
                const updated = projects.filter((project)=> project.id !==id);
                setProjects(updated);
                
              }
           function toggleStatus(id) {
  const updated = projects.map((project) => {
    if (project.id === id) {
      return {
        ...project,
        status:
          project.status === "Active"
            ? "Completed"
            : "Active",
      };
    }
    return project;
  });

  setProjects(updated);
}
  return (
    
    <main
  className={`min-h-screen p-8 ${
    theme === "dark"
      ? "bg-slate-950 text-white"
      : "bg-gray-100 text-black"
  }`}
>


    <div className="max-w-5xl mx-auto">


        {/* Header */}
        <div className="mb-10 flex justify-between items-center">
          <div>
          <h1 className="text-4xl font-bold mb-2">
            Project Dashboard
          </h1>
          <p className="text-slate-400">
            Track and manage your coding projects.
          </p>
        </div>

        <button
        onClick={() =>
            setTheme(theme==="dark"? "light": "dark")
        }
        className="px-4 py-2 rounded-lg border-slate-600"
        > 
        {theme==="dark"? "Light Mode" : "Dark Mode"}
        </button>
        </div>

        {/*Stats Section*/}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

            <div
  className={`p-6 rounded-2xl border ${
    theme === "dark"
      ? "bg-slate-900 border-slate-800"
      : "bg-white border-gray-200 shadow-sm"
  }`}
>
                <p className="text-slate-400 text-sm">Total Projects</p>
                <h3 className="text-3xl font-bold mt-2">{projects.length}</h3>
                </div>

               <div
  className={`p-6 rounded-2xl border ${
    theme === "dark"
      ? "bg-slate-900 border-slate-800"
      : "bg-white border-gray-200 shadow-sm"
  }`}
>

                    <p className="text-slate-400 text-sm">Active</p>
                    <h3 className="text-3xl font-bold mt-2">
                        {projects.filter(p=> p.status==="Active").length}
                    </h3>
                </div>
               <div
  className={`p-6 rounded-2xl border ${
    theme === "dark"
      ? "bg-slate-900 border-slate-800"
      : "bg-white border-gray-200 shadow-sm"
  }`}
>

                    <p className="text-slate-400 text-sm">Completed</p>
                    <h3 className="text-3xl font-bold mt-2">
                       {projects.filter(p => p.status==="Completed").length}
                    </h3>
                    </div>
                    </div>

        {/* Add Project Card */}
       <div
className={`p-6 rounded-2xl border mb-10 ${
  theme === "dark"
    ? "bg-slate-900 border-slate-800"
    : "bg-white border-gray-200 shadow-sm"
}`}
> 
          <h2 className="text-xl font-semibold mb-4">
            Add New Project
          </h2>

          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Enter project name..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter"){
                    addProject();
                }}
              }
             className={`flex-1 px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
  theme === "dark"
    ? "bg-slate-800 border-slate-700 text-white"
    : "bg-white border-gray-300 text-black"
}`}

        ></input>      

            <button
              onClick={addProject}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 transition rounded-xl font-medium"
            >
              Add Project
            </button>
          </div>
        </div>

        {/* Projects List */}
        {projects.length === 0 ? (
          <div className="text-center text-slate-500 mt-20">
            No projects added yet.
          </div>
        ) : (
          <div className="grid gap-6">


            {projects.map((project) => (
              <Link key={project.id} href={`/dashboard/${project.id}`}>
              <div  
              key={project.id}
              className={`p-6 rounded-2xl border ${
  theme === "dark"
    ? "bg-slate-900 border-slate-800"
    : "bg-white border-gray-200"
}`}
>
              
                <div>

                <h3 className="text-lg font-semibold">
                  {project.name}
                </h3>
                <p className="text-sm text-slate-400 mt-2">
                  Created: {project.createdAt}
                </p>
                
                <div className="mt-4">
                    <div
  className={`w-full rounded-full h-2 ${
    theme === "dark" ? "bg-slate-800" : "bg-gray-300"
  }`}
>

           <div
            className="bg-blue-500 h-2 rounded-full transition-all"
            style={{ width: `${project.progress}%` }}

              ></div>
               </div>
               <p className="text-xs text-slate-400 mt-1">
             {project.progress}% complete
               </p>
               </div>


                <span
                onClick={(e) => {
                  e.preventDefault(); 
                  toggleStatus(project.id)
                }}
                    className={`inline-block text-xs px-3 py-1 rounded-full mt-3 cursor-pointer transition ${
                 project.status === "Active"
                    ? "bg-blue-600/20 text-blue-400"
                    : "bg-green-600/20 text-green-400"
                     }`}
>
  {project.status}
</span>

              
              <button
              onClick={(e)=>{ 
                e.preventDefault();
                deleteProject(project.id);
              }}
              className="text-slate-500 hover:text-red-400 transition text-sm"
              >
                Delete
                            </button>
                            <footer className="text-center text-xs text-slate-500 mt-16">
                              Built by Chang Nelly. Hack Club 2026
                            </footer>
            </div>
          </div>
        </Link>
      ))}
          </div>
        )}
      </div>
    </main>
  );
}

