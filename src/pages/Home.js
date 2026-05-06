import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home(){

const [search,setSearch] = useState("");

const navigate = useNavigate();

function handleSearch(){
navigate("/jobs");
}

return(

<div className="container">

<h1>Find Your Dream Job Today</h1>

<input
type="text"
placeholder="Search jobs"
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

<br/><br/>

<button onClick={handleSearch}>
Browse All Jobs
</button>

</div>

);

}

export default Home;