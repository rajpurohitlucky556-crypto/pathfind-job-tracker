import { useEffect, useState } from "react";
import DashboardStats from "./component/DashboardStats";
import ApplicationForm from "./component/ApplicationForm";
import AppList from "./component/appList";



function App() {
    const [applications, setApplications] = useState(() => {
          const saved= localStorage.getItem("pathfind-applications");
          return saved ? JSON.parse(saved):
      [
        {id: 1,
         company: "google",
         role: "front end developer",
         status: "rejected",
         date: "10/10/2026"
        },
        {
           id: 2,
           company: "infosys",
         role: "react developer",
         status: "interview",
         date: "1/23/2026"
        },
      ]
    
    });
    useEffect(() => {
          localStorage.setItem("pathfind-applications",
          JSON.stringify(applications));},
           [applications]);

    
    const [editingId, setEditingId] = useState(null);

     
    function handleAddApplication(newApplication) {
          setApplications((previousApplication) => {
            return[
              ...previousApplication,
              {
                ...newApplication, id: Date.now(),
              }
            ]
          });
        }
function handleDeleteApplication(id) {
    setApplications((previousApplications) => {
        return previousApplications.filter(
            (application) => application.id !== id
        );
    });  
}
function handleEditApplication(application){ 
  setEditingId(application.id)
}
function handleUpdateApplication(updatedApplication) {
    setApplications((previousApplications) =>
        previousApplications.map((application) =>
            application.id === updatedApplication.id
                ? updatedApplication
                : application
        )
    );
    setEditingId(null);
}
    return (
     <div className="min-h-screen bg-slate-50 md:flex">
      <aside className="w-full bg-slate-900 p-6 text-white md:min-h-screen md:w-64 md:shrink-0">
       
        <h1 className="text-2xl font-bold tracking-tight">Pathfind <span className="text-indigo-400">.</span></h1>
        <p className="mt-2 text-sm text-slate-400">Your  Career Companion</p>
        <nav className="mt-10 space-y-2">
          <div className="rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium">
            Dashboard
            </div>
            <div className="rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">
              Applications
            </div>
            <div className="rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">
              Settings
            </div>
        </nav>
        </aside>
        <main className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">
          <header className="mb-8">
            <p className="text-sm font-medium text-indigo-600">
              OVERVIEW
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Dashboard
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Track and manage your job applications.
            </p>
          </header>
          <DashboardStats applications={applications} />
<section className="mt-8 rounded-xl border border border-slate-200 bg-white p-6 shadow-sm">
        <ApplicationForm
         onAddApplication={handleAddApplication}
         onUpdateApplication={handleUpdateApplication}
         editingApplication={applications.find(
            (application) => application.id === editingId
         ) ?? null}
        />
        </section>
        <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <AppList applications={applications}
          onDeleteApplication ={handleDeleteApplication}
          onEditApplication={handleEditApplication}/>
          </section>
         </main>
        
</div> 
  )};
 
 export default App;