import React from "react";

const ApproachIntro = () => {
  return (
    <div className="p-6 bg-gray-50 border rounded-lg shadow">
      <h2 className="text-2xl font-bold text-blue-700 mb-3">
        Project Approaches Overview
      </h2>

      <p className="text-lg text-gray-700 leading-relaxed">
        This project implements three different approaches to fetch, analyze,
        and display flight data of first 5 flights. You can explore each approach by using the
        navigation bar above.
      </p>

      <p className="text-lg text-gray-700 mt-2 leading-relaxed">
        Each approach demonstrates a unique method—from direct client-side
        requests, to backend proxy solutions, all the way to browser automation
        using Playwright and data extraction from fully rendered HTML.
      </p>

      <p className="text-lg text-gray-700 mt-3 font-semibold">
        Use the navigation above to explore Approach 1, Approach 2, and Approach 3.
      </p>
    </div>
  );
};

export default ApproachIntro;
