import { useEffect } from "react";
import API from "../utils/axios";
import { useDispatch } from "react-redux";
import { setAllJobs } from "../redux/jobSlice";

const useGetAllJobs = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await API.get("/jobs");

        if (res.data.success) {
          dispatch(setAllJobs(res.data.jobs));
          
          
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchJobs();
  }, [dispatch]);
};

export default useGetAllJobs;