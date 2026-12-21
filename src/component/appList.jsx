function AppList ({ applications, onDeleteApplication, onEditApplication}) {
    return(
        <div>
            <h2>my application</h2>
            {applications.map((application) => (
                <div key={application.id}>
                   <p>company: {application.company}</p>
                   <p>status: {application.status}</p>
                   <p>role: {application.role}</p>
                   <p>date: {application.date}</p>
                   <button onClick={() => onDeleteApplication(application.id)}>
                       Delete
                   </button>
                   <button onClick={() => onEditApplication(application)}>
                     Edit
                     </button>
                 </div>
            ))}
        </div>
    )
}

export default AppList;