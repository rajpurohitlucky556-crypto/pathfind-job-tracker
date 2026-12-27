import { useEffect, useState } from "react";
function ApplicationForm({ onAddApplication, onUpdateApplication, editingApplication }) {
const [company, setCompany] = useState("");
const [role, setRole] = useState("");
const [status, setStatus] = useState("applied");
const [date, setDate] = useState("");
const [error, setError] = useState("");

useEffect(() => {
    if (editingApplication) {
        setCompany(editingApplication.company);
        setRole(editingApplication.role);
        setStatus(editingApplication.status);
        setDate(editingApplication.date);
        return;
    }

    setCompany("");
    setRole("");
    setStatus("applied");
    setDate("");
}, [editingApplication]);



function handleSubmit(){
    if (!company.trim()|| !role.trim()|| !date){
        setError("please fill company role and date!")
    return;
    }
    setError("");
   const newApplication = {
    company,
    role,
    status,
    date

};

if (editingApplication) {
    onUpdateApplication({ ...newApplication, id: editingApplication.id });
} else {
    onAddApplication(newApplication);
    setCompany("");
    setRole("");
    setStatus("applied");
    setDate("");
}
}

    return(
        <div>

            <h2>Apllication Form</h2>
           
            <input
            type="text"
            placeholder="company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            />
            <input 
            type="text"
            placeholder="role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
                     ></input>

            <select      
       value = {status}
       onChange={(e) => setStatus(e.target.value)}>
            
        <option value="applied">Applied</option>
         <option value = "interview">Interviews</option>
         <option value = "offer">offer</option>
          <option value = "rejected">Rejected</option>
            </select>
       <input 
         type = "date"
         placeholder="Date"
         value={date}
         onChange={(e) => setDate(e.target.value)}
       />
        {error && <p className="text-red-500">{error}</p>}
       
     <button onClick={handleSubmit}>
        {editingApplication ? "Update Application" : "Add Application"}
     </button>
     
            
        </div>
    );
}
export default ApplicationForm;