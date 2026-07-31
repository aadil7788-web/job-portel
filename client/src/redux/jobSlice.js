import { createSlice } from "@reduxjs/toolkit";


const jobSlice = createSlice({
  name: "job",
  initialState: {
    allJobs: [],
    searchedJobs:[],
    loading: false,
   
  },
  reducers: {
    setAllJobs: (state, action) => {
      state.allJobs = action.payload;
    },
    setSearchedJobs:(state,action) =>{
      state.searchedJobs = action.payload;
    },
    setLoading: (state, action) => {
  state.loading = action.payload;
},
  },
});
export const { setAllJobs,setSearchedJobs, setLoading } = jobSlice.actions;

export default jobSlice.reducer;