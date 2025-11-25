import React from "react";

const Approach3 = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-blue-700">
        Approach 3: Browser Automation + HTML Parsing (Final Working Approach)
      </h1>

      <p className="text-lg leading-relaxed text-gray-700">
        After exhausting all API-based methods, I moved to a full browser-automation
        workflow to extract flight data from MakeMyTrip. Since MMT renders flight
        results dynamically inside the browser and protects its backend APIs behind
        server-side logic, no public JSON endpoint or proxy call could provide the
        required flight listings. As a result, the only reliable way to retrieve
        complete search results was to load the website in a real browser and scrape
        the rendered DOM.
      </p>

      <p className="text-lg leading-relaxed text-gray-700 mt-4">
        To achieve this, I used <span className="font-semibold">Playwright</span> with a
        persistent Brave browser profile. This allowed me to bypass bot-detection
        measures and load MakeMyTrip exactly as a real user would. Once the search
        page was fully rendered, I captured the complete HTML using:
      </p>

      <pre className="bg-gray-100 p-3 rounded text-sm mt-2">
        page.content() → saved as flight_search_windows.html
      </pre>

      <p className="text-lg leading-relaxed text-gray-700 mt-4">
        After storing the HTML locally, I parsed the flight cards using
        <span className="font-semibold"> BeautifulSoup</span>. I defined multiple fallback class
        selectors to identify flight containers, since MakeMyTrip frequently changes
        its frontend class names. For each card, I extracted critical details such as:
      </p>

      <ul className="list-disc pl-6 text-gray-700 text-lg mt-3">
        <li>Airline name</li>
        <li>Flight number</li>
        <li>Departure & arrival airports</li>
        <li>Departure & arrival times</li>
        <li>Duration and stop information</li>
        <li>Raw price + extracted numeric price</li>
        <li>Fare type & baggage info</li>
      </ul>

      <p className="text-lg leading-relaxed text-gray-700 mt-4">
        The parsing function returned a structured list of flight objects, which was
        then exposed through a <span className="font-semibold">FastAPI endpoint</span>:
      </p>

      <pre className="bg-gray-100 p-3 rounded text-sm mt-2">
        GET /flights?from=DEL&to=BOM&date=26/11/2025
      </pre>

      <p className="text-lg leading-relaxed text-gray-700 mt-4">
        This endpoint internally triggers the Playwright workflow (via
        <code>main()</code>), waits for the page render, parses the saved HTML, and returns
        the final JSON response to the frontend.
      </p>

      <h2 className="text-xl font-bold mt-6 text-blue-700">Conclusion</h2>

      <p className="text-lg leading-relaxed text-gray-700 mt-2">
        This browser-automation + HTML-parsing approach is currently the only reliable
        method to retrieve actual flight results from MakeMyTrip. Their backend APIs
        are not publicly accessible, and the data is generated dynamically in the
        browser, making automated scraping with a real browser the most stable
        solution.
      </p>
    </div>
  );
};

export default Approach3;
