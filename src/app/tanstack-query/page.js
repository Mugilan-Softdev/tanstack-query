"use client";
import { useQuery } from "@tanstack/react-query";
import React from "react";

const fetchUser = async () => {
  const res = await fetch(`/api/user`);

  return res.json();
};

const page = () => {
  const { data, isLoading, isFetching, error, isError } = useQuery({
    queryKey: ["users"],
    queryFn: () => fetchUser(),
    keepPreviousData: true,
    staleTime: 50000,
  });

  console.log("isloading", isLoading);
  console.log("isfetching", isFetching);

  return (
    <div>
      {data?.data?.map((item) => (
        <div key={item._id || item.id}>
          <p>{item.name}</p>
        </div>
      ))}
    </div>
  );
};

export default page;
