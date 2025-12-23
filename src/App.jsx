import { useRef, useEffect } from "react";
import Chart from "chart.js/auto";

function App() {
  const revenueCanvasRef = useRef(null);
  const trafficCanvasRef = useRef(null);
  const revenueChartRef = useRef(null);
  const trafficChartRef = useRef(null);

  useEffect(() => {
    const revenueCtx = revenueCanvasRef.current.getContext("2d");
    const trafficCtx = trafficCanvasRef.current.getContext("2d");

    const revenueChart = new Chart(revenueCtx, {
      type: "line",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
          {
            label: "Revenue ($k)",
            data: [42, 50, 48, 60, 72, 80],
            borderColor: "rgba(59,130,246,1)",
            backgroundColor: "rgba(59,130,246,0.12)",
            fill: true,
            tension: 0.35,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
        },
        scales: {
          x: {
            grid: { display: false },
          },
          y: {
            beginAtZero: false,
            grid: { color: "rgba(209,213,219,0.5)" },
          },
        },
      },
    });

    const trafficChart = new Chart(trafficCtx, {
      type: "bar",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [
          {
            label: "Sessions",
            data: [1200, 1500, 1380, 1600, 1900, 1700, 1400],
            backgroundColor: "rgba(16,185,129,0.9)",
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
        },
        scales: {
          x: {
            grid: { display: false },
          },
          y: {
            beginAtZero: true,
            grid: { color: "rgba(209,213,219,0.5)" },
          },
        },
      },
    });

    revenueChartRef.current = revenueChart;
    trafficChartRef.current = trafficChart;

    return () => {
      revenueChart.destroy();
      trafficChart.destroy();
    };
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#f3f4f6", padding: 24 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <header style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 28, margin: 0 }}>Analytics Dashboard</h1>
          <p style={{ marginTop: 8, color: "#6b7280" }}>
            Key KPIs at a glance, detailed charts below.
          </p>
        </header>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              background: "#ffffff",
              borderRadius: 12,
              padding: 16,
              boxShadow: "0 10px 25px rgba(15,23,42,0.05)",
            }}
          >
            <span style={{ fontSize: 12, color: "#9ca3af" }}>
              Total Revenue
            </span>
            <div style={{ fontSize: 26, fontWeight: 600, marginTop: 6 }}>
              $382k
            </div>
            <span style={{ fontSize: 12, color: "#16a34a" }}>
              +18% vs last month
            </span>
          </div>

          <div
            style={{
              background: "#ffffff",
              borderRadius: 12,
              padding: 16,
              boxShadow: "0 10px 25px rgba(15,23,42,0.05)",
            }}
          >
            <span style={{ fontSize: 12, color: "#9ca3af" }}>Active Users</span>
            <div style={{ fontSize: 26, fontWeight: 600, marginTop: 6 }}>
              8,430
            </div>
            <span style={{ fontSize: 12, color: "#16a34a" }}>
              +9% this week
            </span>
          </div>

          <div
            style={{
              background: "#ffffff",
              borderRadius: 12,
              padding: 16,
              boxShadow: "0 10px 25px rgba(15,23,42,0.05)",
            }}
          >
            <span style={{ fontSize: 12, color: "#9ca3af" }}>
              Conversion Rate
            </span>
            <div style={{ fontSize: 26, fontWeight: 600, marginTop: 6 }}>
              4.7%
            </div>
            <span style={{ fontSize: 12, color: "#ef4444" }}>
              -0.3% vs last week
            </span>
          </div>
        </section>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1.4fr)",
            gap: 20,
          }}
        >
          <div
            style={{
              background: "#ffffff",
              borderRadius: 12,
              padding: 16,
              boxShadow: "0 10px 25px rgba(15,23,42,0.05)",
              minHeight: 320,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <h2 style={{ fontSize: 16, margin: 0 }}>Revenue Trend</h2>
              <span style={{ fontSize: 12, color: "#9ca3af" }}>
                Last 6 months
              </span>
            </div>
            <div style={{ height: 260 }}>
              <canvas ref={revenueCanvasRef} />
            </div>
          </div>

          <div
            style={{
              background: "#ffffff",
              borderRadius: 12,
              padding: 16,
              boxShadow: "0 10px 25px rgba(15,23,42,0.05)",
              minHeight: 320,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <h2 style={{ fontSize: 16, margin: 0 }}>Weekly Traffic</h2>
              <span style={{ fontSize: 12, color: "#9ca3af" }}>Sessions</span>
            </div>
            <div style={{ height: 260 }}>
              <canvas ref={trafficCanvasRef} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
