import React, { useState, useEffect } from "react";

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://openlibrary.org/search.json");
      const result = await res.json();

      setData(result);
      setLoading(false);
    };

    fetchData();
  }, []);

  return (
    <div>
      <h1>Posts</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        data.slice(0, 5).map((item) => (
          <p key={item.id}>{item.title}</p>
        ))
      )}
    </div>
  );
}

export default App;