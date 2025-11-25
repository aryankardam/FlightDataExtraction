import React from "react";
import ResultApproach2 from "./ResultApproach2";

const Approach2 = () => {
  return (
    <div>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4 text-blue-700">
          Approach 2: Exploring a Backend Proxy
        </h1>

        <p className="text-lg leading-relaxed text-gray-700">
          In this approach, I explored the possibility of bypassing the CORS
          issue by routing the request through a backend proxy. The idea was to
          use a lightweight Node.js server that would forward our request to the
          MakeMyTrip API and return the response back to the frontend.
        </p>

        <p className="text-lg leading-relaxed text-gray-700 mt-4">
          Server-to-server communication is not restricted by CORS, so using a
          backend proxy is typically an effective way to access third-party APIs
          that block browser requests. The frontend would simply call an
          endpoint like
          <span className="font-mono bg-gray-200 px-2 py-1 rounded">
            /api/fare
          </span>
          , and the Node server would fetch the actual data from the MakeMyTrip
          API.
        </p>

        <p className="text-lg leading-relaxed text-gray-700 mt-4">
          While the backend proxy successfully eliminates CORS errors, the
          MakeMyTrip API used for testing provides data only for calendar-based
          fares and does not expose full flight-level details. This means that
          although the proxy setup works technically, the available endpoint
          does not contain the complete dataset needed for the task.
        </p>

        <h2 className="text-xl font-bold mt-6 text-blue-700">Conclusion:</h2>
        <p className="text-lg leading-relaxed text-gray-700 mt-2">
          Setting up a backend proxy is a valid and reliable solution for
          bypassing browser-level CORS restrictions. However, its usefulness
          depends entirely on the availability of a suitable public API from
          MakeMyTrip — which, in this case, is limited.
        </p>
      </div>
      <div>
        <ResultApproach2 />
      </div>
    </div>
  );
};

export default Approach2;
