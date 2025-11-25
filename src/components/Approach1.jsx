import React from "react";

const Approach1 = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-blue-700">
        Approach 1: Using Fetch API
      </h1>

      <p className="text-lg leading-relaxed text-gray-700">
        In this approach, we attempted to fetch the flight fare data directly from the MakeMyTrip API 
        using the native <span className="font-semibold">fetch()</span> method inside our React application.
        However, the request was blocked due to <span className="font-semibold">CORS (Cross-Origin Resource Sharing)</span> restrictions.
      </p>

      <p className="text-lg leading-relaxed text-gray-700 mt-4">
        MakeMyTrip’s APIs are protected and do not allow requests from client-side browsers.  
        Since their server does not include the required{" "}
        <span className="font-mono bg-gray-200 px-2 py-1 rounded">
          Access-Control-Allow-Origin
        </span>{" "}
        header, the browser prevents the request for security reasons.
      </p>

      <p className="text-lg leading-relaxed text-gray-700 mt-4">
        Due to this restriction, we cannot directly fetch their API data using Fetch or Axios 
        on the frontend. Instead, we must use a backend proxy server to handle the request.
      </p>

      <p className="text-lg leading-relaxed text-gray-700 mt-4 font-semibold">
        Conclusion:  
      </p>
      <p className="text-lg leading-relaxed text-gray-700">
        <span className="font-bold">Direct Fetch API from React is not possible</span> for MakeMyTrip 
        because of the CORS policy enforced on their server.
      </p>
    </div>
  );
};

export default Approach1;
