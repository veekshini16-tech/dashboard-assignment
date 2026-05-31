import { useDispatch } from "react-redux";
import { removeWidget } from "../redux/dashboardSlice";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const WidgetCard = ({ widget, categoryId }) => {
  const dispatch = useDispatch();

  const cloudData = [
    { name: "Connected", value: 2 },
    { name: "Not Connected", value: 2 },
  ];

  const riskData = [
    { name: "Failed", value: 1689 },
    { name: "Warning", value: 681 },
    { name: "Not available", value: 36 },
    { name: "Passed", value: 7253 },
  ];

  const cloudColors = ["#3B82F6", "#E0E7FF"]; 
  const riskColors = ["#B91C1C", "#FBBF24", "#CBD5E1", "#10B981"];

  return (
    <div className="widget-card">
      <button
        className="close-btn"
        onClick={() =>
          dispatch(
            removeWidget({
              categoryId,
              widgetId: widget.id,
            })
          )
        }
      >
        ✕
      </button>

      <h3>{widget.name}</h3>

      {widget.name === "Cloud Accounts" && (
        <div className="chart-wrapper">
          <div className="donut-box">
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie
                  data={cloudData}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                >
                  {cloudData.map((entry, index) => (
                    <Cell key={index} fill={cloudColors[index]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="center-text">
              <h2>2</h2>
              <span>Total</span>
            </div>
          </div>
          <div className="chart-legend">
            <div className="legend-item">
              <span className="dot" style={{ background: "#3B82F6" }} />
              Connected (2)
            </div>
            <div className="legend-item">
              <span className="dot" style={{ background: "#E0E7FF" }} />
              Not Connected (2)
            </div>
          </div>
        </div>
      )}

      {widget.name === "Cloud Account Risk Assessment" && (
        <div className="chart-wrapper">
          <div className="donut-box">
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie
                  data={riskData}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                >
                  {riskData.map((entry, index) => (
                    <Cell key={index} fill={riskColors[index]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="center-text">
              <h2>9659</h2>
              <span>Total</span>
            </div>
          </div>
          <div className="chart-legend">
            <div className="legend-item">
              <span className="dot" style={{ background: "#B91C1C" }} />
              Failed (1689)
            </div>
            <div className="legend-item">
              <span className="dot" style={{ background: "#FBBF24" }} />
              Warning (681)
            </div>
            <div className="legend-item">
              <span className="dot" style={{ background: "#CBD5E1" }} />
              Not available (36)
            </div>
            <div className="legend-item">
              <span className="dot" style={{ background: "#10B981" }} />
              Passed (7253)
            </div>
          </div>
        </div>
      )}

      {widget.name === "Top 5 Namespace Specific Alerts" && (
        <ResponsiveContainer width="100%" height={180}>
          <BarChart
            data={[
              { name: "default", alerts: 45 },
              { name: "kube", alerts: 32 },
              { name: "prod", alerts: 28 },
              { name: "dev", alerts: 18 },
              { name: "test", alerts: 10 },
            ]}
          >
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="alerts" fill="#3B82F6" />
          </BarChart>
        </ResponsiveContainer>
      )}

      {widget.name === "Workload Alerts" && (
        <ResponsiveContainer width="100%" height={180}>
          <BarChart
            data={[
              { name: "Pods", alerts: 65 },
              { name: "Deploy", alerts: 40 },
              { name: "Daemon", alerts: 25 },
              { name: "Stateful", alerts: 18 },
            ]}
          >
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="alerts" fill="#10B981" />
          </BarChart>
        </ResponsiveContainer>
      )}

      {/* MATCHED VISUAL PERCENTAGES FOR IMAGE RISK ASSESSMENT */}
      {widget.name === "Image Risk Assessment" && (
        <div className="risk-section">
          <h4>1470 Total Vulnerabilities</h4>
          <div className="risk-bar">
            <div className="critical" style={{ width: "10%" }}></div>
            <div className="high" style={{ width: "30%" }}></div>
            <div className="medium" style={{ width: "50%" }}></div>
            <div className="low" style={{ width: "10%" }}></div>
          </div>
          <div className="risk-labels">
            <span>Critical (9)</span>
            <span>High (150)</span>
            <span>Medium (800)</span>
            <span>Low (511)</span>
          </div>
        </div>
      )}

      {/* MATCHED VISUAL PERCENTAGES FOR IMAGE SECURITY ISSUES */}
      {widget.name === "Image Security Issues" && (
        <div className="risk-section">
          <h4>2 Total Images</h4>
          <div className="risk-bar">
            <div className="critical" style={{ width: "25%" }}></div>
            <div className="high" style={{ width: "45%" }}></div>
            <div className="medium" style={{ width: "20%" }}></div>
            <div className="low" style={{ width: "10%" }}></div>
          </div>
          <div className="risk-labels">
            <span>Critical (2)</span>
            <span>High (2)</span>
          </div>
        </div>
      )}

      {(widget.name === "Open Tickets" || widget.name === "Resolved Tickets") && (
        <div className="empty-state">{widget.text}</div>
      )}

      {![
        "Cloud Accounts",
        "Cloud Account Risk Assessment",
        "Top 5 Namespace Specific Alerts",
        "Workload Alerts",
        "Image Risk Assessment",
        "Image Security Issues",
        "Open Tickets",
        "Resolved Tickets",
      ].includes(widget.name) && <p>{widget.text}</p>}
    </div>
  );
};

export default WidgetCard;