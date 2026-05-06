import { useParams } from "react-router-dom";

import jobs from "../data/jobs";

function JobDetails(){

const {id} = useParams();

const job = jobs.find(
(job)=>job.id === parseInt(id)
);

function applyJob(){
alert("Success! Application Submitted");
}

return(

<div className="container">

<h2>{job.title}</h2>

<p><b>Company:</b> {job.company}</p>

<p><b>Salary:</b> {job.salary}</p>

<p><b>Type:</b> {job.type}</p>

<p>{job.description}</p>

<button onClick={applyJob}>
Apply Now
</button>

</div>

);

}

export default JobDetails;