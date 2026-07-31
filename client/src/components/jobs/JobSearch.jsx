import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSearchedJobs } from "../../redux/jobSlice";

const JobSearch = () => {

    const [query,setQuery] = useState("");

    const dispatch = useDispatch();

    const {allJobs} = useSelector(
        (store)=>store.job
    );

useEffect(() => {
  if (!query.trim()) {
    dispatch(setSearchedJobs(allJobs));
    return;
  }

  const filteredJobs = allJobs.filter((job) =>
    job.title.toLowerCase().includes(query.toLowerCase()) ||
    job.company?.name.toLowerCase().includes(query.toLowerCase())
    
  );
console.log("All Jobs:", allJobs);
  dispatch(setSearchedJobs(filteredJobs));
}, [query, allJobs, dispatch]);
    


return (

<div className="flex gap-3">

<input
type="text"
placeholder="Search job title..."
value={query}
onChange={(e)=>setQuery(e.target.value)}
className="border border-gray-300 p-2 rounded w-full"
/>


{/* <button
onClick={searchJobHandler}
className="bg-blue-600 text-white px-5 rounded"
>
Search
</button> */}


</div>

)

}

export default JobSearch;
