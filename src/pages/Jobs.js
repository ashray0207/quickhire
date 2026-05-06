import { useState } from "react";

import jobsData from "../data/jobs";

import JobCard from "../components/JobCard";

function Jobs(){

const [filter,setFilter] = useState("All");

let filteredJobs = jobsData;

if(filter !== "All"){

filteredJobs = jobsData.filter(
(job)=>job.type === filter
);

}

return(

<div className="container">

<h2>Available Jobs</h2>

<button onClick={()=>setFilter("All")}>
All
</button>

<button onClick={()=>setFilter("Remote")}>
Remote
</button>

<button onClick={()=>setFilter("Full-Time")}>
Full-Time
</button>

<div className="jobs">

{
filteredJobs.map((job)=>(
<JobCard key={job.id} job={job}/>
))
}

</div>

</div>

);

}

export default Jobs;