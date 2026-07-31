import { useEffect } from "react";
import API from "../utils/axios";
import { useDispatch } from "react-redux";
import { setAllJobs, setLoading } from "../redux/jobSlice";

const useGetAllJobs = (keyword = "") => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchJobs = async () => {
      dispatch(setLoading(true));

      try {

        const res = await API.get(`/jobs?keyword=${keyword}`);

        if (res.data.success) {
          dispatch(setAllJobs(res.data.jobs));
        }
      } catch (error) {
        console.log(error);
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchJobs();
  }, [dispatch, keyword]);
};

export default useGetAllJobs;