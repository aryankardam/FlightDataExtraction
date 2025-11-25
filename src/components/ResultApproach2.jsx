import React from "react";
import { useQuery } from "@tanstack/react-query";

const ResultApproach2 = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["fareData"],
    queryFn: async () => {
      const res = await fetch("http://localhost:5000/api/fare");
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
  });

  if (isLoading) return <h1 className="text-center p-5">Loading...</h1>;
  if (error)
    return (
      <h1 className="text-center p-5 text-red-600">
        Failed to fetch data from backend proxy
      </h1>
    );

  const faresArray = Object.entries(data?.fares || {})
    .map(([id, fare]) => ({ id, ...fare }))
    .filter(
      (fare) =>
        fare?.fr?.trim() !== "" &&
        fare?.lFrTxt?.trim() !== "" &&
        fare.lFrTxt !== "View"
    )
    .slice(0, 10); // ✅ LIMIT TO FIRST 10 ONLY

  return (
    <div className="bg-stone-200 min-h-screen p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">
        Backend Proxy Result (Approach 2)
      </h1>

      {faresArray.length === 0 ? (
        <p className="text-center text-gray-700 text-lg">
          No valid fare data available.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {faresArray.map((fare) => (
            <div
              key={fare.id}
              className="p-5 bg-white rounded-lg shadow-lg border border-gray-100 hover:shadow-xl transition duration-200"
            >
              <h2 className="text-xl font-bold text-blue-700 mb-2">
                {fare.airlineInfo?.name || "N/A"}
              </h2>

              <p className="text-gray-600 text-lg mb-1">{fare.txt}</p>

              <p className="text-green-600 font-extrabold text-xl">
                {fare.lFrTxt}
              </p>

              <p className="text-sm mt-3 text-gray-500">
                Airline Code: {fare.airlineInfo?.codes?.join(", ") || "N/A"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResultApproach2;
