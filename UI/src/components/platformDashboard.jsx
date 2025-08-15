import React, { useEffect, useState } from "react";

import Chart from "react-apexcharts";
import createAxios from "../utils/axios.config";

export default function PlatformDashboard() {
  const [platforms, setPlatforms] = useState([]);
  const [selectedPlatform, setSelectedPlatform] = useState(null);
   const axiosInstance=createAxios()
  const getPlatforms = async () => {
    try {
      const res = await axiosInstance.get("/api/getplatform");
      setPlatforms(res.data.platfroms || []); 
    } catch (error) {
      console.error("Error fetching platforms:", error);
    }
  };

  useEffect(() => {
    getPlatforms();
  }, []);

  console.log(platforms,"platforms==>")
  // Sample chart options — replace engagement/impressions with real data from backend
  const chartOptions = {
    chart: { id: "engagement-chart" },
    xaxis: { categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"] },
  };

  const chartSeries = [
    {
      name: "Engagement",
      data: selectedPlatform?.engagement || [10, 20, 30, 25, 40, 50],
    },
    {
      name: "Impressions",
      data: selectedPlatform?.impressions || [50, 60, 70, 60, 80, 90],
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Connected Platforms</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {platforms.map((platform, idx) => (
          <li
            key={idx}
            style={{
              padding: "10px",
              border: "1px solid #ccc",
              marginBottom: "5px",
              cursor: "pointer",
              background:
                selectedPlatform?.platformType === platform.platformType
                  ? "#f0f8ff"
                  : "#fff",
            }}
            onClick={() => setSelectedPlatform(platform)}
          >
            <strong>{platform.platformType}</strong> — {platform.name}
          </li>
        ))}
      </ul>

      {selectedPlatform && (
        <div style={{ marginTop: "20px" }}>
          <h3>{selectedPlatform.name}</h3>
          <p>Email: {selectedPlatform.email}</p>
          <p>Platform: {selectedPlatform.platformType}</p>
          <img
            src={selectedPlatform.profileImg}
            alt={selectedPlatform.name}
            style={{ width: "80px", height: "80px", borderRadius: "50%" }}
          />

          <div style={{ marginTop: "20px" }}>
            <Chart
              options={chartOptions}
              series={chartSeries}
              type="line"
              height={300}
            />
          </div>
        </div>
      )}
    </div>
  );
}
