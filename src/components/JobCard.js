import { Link } from "react-router-dom";

function JobCard({job}){

return(

<div className="card">

<h3>{job.title}</h3>

<p>{job.company}</p>

<p>{job.salary}</p>

<p>{job.type}</p>

<Link to={`/jobs/${job.id}`}>
<button>View Details</button>
</Link>

</div>

);

}

export default JobCard;