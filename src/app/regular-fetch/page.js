"use client";
import React, { useEffect, useState } from "react";

const page = () => {
  const [userData, setUserData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search,setSearch]=useState("")
  const [isLoading,setIsLoading]=useState(false)
  const [isError,setIsError]=useState(false)

  const fetchUserData = async () => {
    try {
        setIsLoading(true)
      const response = await fetch(
        `/api/user?page=${currentPage}&limit=${limit}&search=${search}`
      );

      const data = await response.json();
      setUserData(data.data);
      setIsLoading(false)
      console.log(data);
    } catch (error) {
      console.error("error while getting data:", error);
      setIsError(true)
    }
  };

  useEffect(() => {
    fetchUserData();
  }, [limit, currentPage,search]);

  if (isLoading) {
    return(
        <h1>loading</h1>
    )
  }
   if (isError) {
    return(
        <h1>error while fetching data</h1>
    )
  }
  return (
    <div className="p-4">
        <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)} />
      <table className="border-collapse border border-gray-400 w-full">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-400 px-4 py-2">Name</th>
            <th className="border border-gray-400 px-4 py-2">Email</th>
            <th className="border border-gray-400 px-4 py-2">Age</th>
            <th className="border border-gray-400 px-4 py-2">Address</th>
          </tr>
        </thead>
        <tbody>
          {userData?.map((user, index) => (
            <tr key={index} className="hover:bg-gray-100">
              <td className="border border-gray-400 px-4 py-2">{user.name}</td>
              <td className="border border-gray-400 px-4 py-2">{user.email}</td>
              <td className="border border-gray-400 px-4 py-2">{user.age}</td>
              <td className="border border-gray-400 px-4 py-2">
                {user.address}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <button onClick={() => setCurrentPage(currentPage - 1)}>
          Previous
        </button>
        <button onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
      </div>
    </div>
  );
};

export default page;
