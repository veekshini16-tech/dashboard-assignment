const dashboardData = [
  {
    id: "cspm",
    name: "CSPM Executive Dashboard",
    widgets: [
      {
        id: 1,
        name: "Cloud Accounts",
        text: "Connected (2) | Not Connected (2)",
        checked: true,
      },
      {
        id: 2,
        name: "Cloud Account Risk Assessment",
        text:
          "Failed (1689), Warning (681), Passed (7253), Not Available (36)",
        checked: true,
      },
    ],
  },

  {
    id: "cwpp",
    name: "CWPP Dashboard",
    widgets: [
      {
        id: 3,
        name: "Top 5 Namespace Specific Alerts",
        text: "No Graph data available!",
        checked: true,
      },
      {
        id: 4,
        name: "Workload Alerts",
        text: "No Graph data available!",
        checked: true,
      },
    ],
  },

  {
    id: "registry",
    name: "Registry Scan",
    widgets: [
      {
        id: 5,
        name: "Image Risk Assessment",
        text: "1470 Total Vulnerabilities",
        checked: true,
      },
      {
        id: 6,
        name: "Image Security Issues",
        text: "2 Total Images",
        checked: true,
      },
    ],
  },

  {
    id: "ticket",
    name: "Ticket Dashboard",
    widgets: [
      {
        id: 7,
        name: "Open Tickets",
        text: "No ticket data available!",
        checked: true,
      },
      {
        id: 8,
        name: "Resolved Tickets",
        text: "No ticket data available!",
        checked: true,
      },
    ],
  },
];

export default dashboardData;