 function DashboardStats({ applications }) {

 const STATS = [
    { label: "total applications", value: applications.length },
    { label: "Applied", value: applications.filter((app)=> app.status === "applied").length,},
    { label:"interview",value: applications.filter((app) =>  app.status === "interview").length, },
    { label: "Offer",value: applications.filter((app)=> app.status === "offer").length, },
    { label: "Reject", value:applications.filter((app) => app.status === "rejected").length, }
];
 
 return(
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {STATS.map((stat) => (
                <div key={stat.label} className="rounded-xl bg-white p-5 shadow">
                    <p className="text-sm text-slate-500">{stat.label}</p>
                    <h2 className="mt-2 text 3x1 font-bold text-slate-800">{stat.value}
                    </h2>
                    </div>
            ))}
   </div>    
   );
 }
 export default DashboardStats;