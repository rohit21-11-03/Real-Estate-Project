import { useEffect, useState } from "react";
import API from "../api";

function Dashboard() {
  const [content, setContent] = useState([]);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = () => {
    API.get("/content").then(res => setContent(res.data));
  };

  const updateContent = (section, text) => {
    API.post("/content", { section, text })
      .then(() => {
        alert(section + " updated!");
        fetchContent();
      });
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Admin Dashboard</h2>

      {content.map(item => (
        <div key={item.id} className="mb-4 p-3 border rounded shadow-sm">
          
          <label className="fw-bold text-capitalize mb-2">
            {item.section}
          </label>

          <textarea
            className="form-control"
            defaultValue={item.text}
            rows="3"
            onBlur={(e) =>
              updateContent(item.section, e.target.value)
            }
          />

        </div>
      ))}
    </div>
  );
}

export default Dashboard;