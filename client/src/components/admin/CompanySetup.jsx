import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../utils/axios";
import toast from "react-hot-toast";


import React from 'react'

const CompanySetup = () => {

    const { id } = useParams();

const [input, setInput] = useState({
  name: "",
  description: "",
  website: "",
  location: "",
  file: null,
  logo: ""
});

const [loading, setLoading] = useState(false);

useEffect(() => {
  const fetchCompany = async () => {
    try {
      const res = await API.get(`/company/${id}`);

      if (res.data.success) {
        setInput({
          name: res.data.company.name || "",
          description: res.data.company.description || "",
          website: res.data.company.website || "",
          location: res.data.company.location || "",
          file:null,
          logo: res.data.company.logo || "",
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  fetchCompany();
}, [id]);

const changeEventHandler = (e) => {
  setInput({
    ...input,
    [e.target.name]: e.target.value,
  });
};
const submitHandler = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const formData = new FormData();

    formData.append("name", input.name);
    formData.append("description", input.description);
    formData.append("website", input.website);
    formData.append("location", input.location);

    if (input.file) {
      formData.append("file", input.file);
    }

    const res = await API.put(`/company/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (res.data.success) {
      toast.success(res.data.message);
    }
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Failed to update company"
    );
  } finally {
    setLoading(false);
  }
};
  return (
    

  <div className="max-w-3xl mx-auto py-10 px-6">
    <div className="bg-white shadow-lg rounded-xl p-8">
      <h1 className="text-3xl font-bold mb-8">
        Company Setup
      </h1>

      <form onSubmit={submitHandler} className="space-y-5">

        <input
          type="text"
          name="name"
          value={input.name}
          onChange={changeEventHandler}
          placeholder="Company Name"
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="website"
          value={input.website}
          onChange={changeEventHandler}
          placeholder="Website"
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          name="location"
          value={input.location}
          onChange={changeEventHandler}
          placeholder="Location"
          className="w-full border p-3 rounded-lg"
        />
  <input
  type="file"
  accept="image/*"
  onChange={(e) => {
    const file = e.target.files[0];
    if(file){
    setInput({
      ...input,
      file,logo: URL.createObjectURL(file),
    })
  }
  }}
/>

        <textarea
          name="description"
          value={input.description}
          onChange={changeEventHandler}
          placeholder="Description"
          rows="5"
          className="w-full border p-3 rounded-lg"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          {loading ? "Updating..." : "Update Company"}
        </button>

      </form>
    </div>
  </div>
  )
}

export default CompanySetup
