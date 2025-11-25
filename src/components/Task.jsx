import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const Task = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Ensure default params on first load
  useEffect(() => {
    if (!searchParams.get("fromm") || !searchParams.get("to") || !searchParams.get("date")) {
      setSearchParams({
        fromm: "DEL",
        to: "BOM",
        date: "26/11/2025",
      });
    }
  }, []);

  // Read params from URL
  const fromm = searchParams.get("fromm") || "DEL";
  const to = searchParams.get("to") || "BOM";
  const date = searchParams.get("date") || "26/11/2025";

  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);

  // Build dynamic backend URL
  const URL = `https://gaston-gleesome-kaylen.ngrok-free.dev/flights?fromm=${fromm}&to=${to}&date=${date}`;

  useEffect(() => {
    const fetchFlights = async () => {
      try {
        const res = await fetch(URL);
        const data = await res.json();
        setFlights(data);
      } catch (err) {
        console.error("Error fetching flights:", err);
      } finally {
        setLoading(false);
      }
    };

    setLoading(true);
    fetchFlights();
  }, [fromm, to, date]); // fetch when params change

  if (loading)
    return <h1 className="text-center p-5">Loading flight data...</h1>;

  // Only first 5 flights
  const firstFiveFlights = flights.slice(0, 5);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
        Flight Results ({fromm} → {to})
      </h1>

      {firstFiveFlights.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">No flights found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {firstFiveFlights.map((flight, index) => (
            <div
              key={index}
              className="p-5 bg-white rounded-lg shadow border hover:shadow-xl transition"
            >
              <h2 className="text-xl font-bold text-blue-700">
                {flight.airline}
              </h2>

              <p className="text-gray-600 mt-1">
                Flight No: {flight.flight_number}
              </p>

              <p className="mt-2 font-semibold">
                {flight.departure_airport} ({flight.departure_time})
                <span className="mx-2 text-gray-500">→</span>
                {flight.arrival_airport} ({flight.arrival_time})
              </p>

              <p className="text-gray-700 mt-1">Duration: {flight.duration}</p>
              <p className="text-gray-700 mt-1">Stops: {flight.stops}</p>

              <p className="text-green-700 font-bold mt-3 text-xl">
                {flight.price ? `${flight.price}` : "Price not available"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Task;
