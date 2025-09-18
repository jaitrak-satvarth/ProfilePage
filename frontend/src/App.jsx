import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [data, setData] = useState([]);

  async function fetchData() {
    console.log(import.meta.env.VITE_API_URL, "hdsaihdio");
    try {
      const responce = await fetch(
        `${import.meta.env.VITE_API_URL}profileuser`
      );
      console.log(responce, "response");
      if (!responce.ok) {
        throw new Error("Network responce is not ok");
      }
      const result = await responce.json();
      console.log(result, "jhdgsf");
      setData(result);
      console.log(data, "data");
    } catch (error) {
      console.log("Error Fatching Data:- ", error);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <div>
        <h1>Hello World</h1>
        {data && (
          <div>
            {data.map((item, index) => (
              <div key={index}>{item.name}</div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default App;
