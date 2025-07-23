import React, { useState, useEffect } from "react";
import axios from "axios";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Box, Button, TextField, Typography } from "@mui/material";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import ClearIcon from "@mui/icons-material/Clear";
import {
  createOrganisation,
  getAllOrganisations,
  deleteOrganisation,
  updateOrganisation,
  getOrganisationById,
  getAllRoleGroups,
} from "@/lib/axiosApiServices";

// Register all required components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// Function to generate the entire color palette
const generateColorPalette = () => {
  const primaryColor = {
    main: "rgba(56, 178, 172, 1)",
    light: "rgba(56, 178, 172, 0.2)",
    dark: "rgba(44, 122, 123, 1)",
  };

  const secondaryColor = {
    main: "rgba(79, 70, 229, 1)",
    light: "rgba(79, 70, 229, 0.2)",
    dark: "rgba(67, 56, 202, 1)",
  };

  return {
    primary: primaryColor.main,
    primaryLight: primaryColor.light,
    primaryDark: primaryColor.dark,
    secondary: secondaryColor.main,
    secondaryLight: secondaryColor.light,
    secondaryDark: secondaryColor.dark,
    success: "rgba(34, 197, 94, 1)",
    successLight: "rgba(34, 197, 94, 0.2)",
    danger: "rgba(239, 68, 68, 1)",
    dangerLight: "rgba(239, 68, 68, 0.2)",
    warning: "rgba(234, 179, 8, 1)",
    warningLight: "rgba(234, 179, 8, 0.2)",
    info: "rgba(6, 182, 212, 1)",
    infoLight: "rgba(6, 182, 212, 0.2)",
    barColors: [
      "rgba(56, 178, 172, 1)",
      "rgba(79, 70, 229, 1)",
      "rgba(234, 179, 8, 1)",
      "rgba(6, 182, 212, 1)",
    ],
    pieColors: [
      "rgba(56, 178, 172, 1)",
      "rgba(79, 70, 229, 1)",
      "rgba(239, 68, 68, 1)",
      "rgba(34, 197, 94, 1)",
      "rgba(234, 179, 8, 1)",
    ],
  };
};

const MetricCard = ({ title, children }) => {
  return (
    <Box
      sx={{
        position: "relative",
        borderRadius: "12px",
        p: 3,
        bgcolor: "background.paper",
        overflow: "hidden",
        transition: "transform 0.3s ease-in-out",
        "&:hover": {
          transform: "scale(1.02)",
        },
        boxShadow: 3,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        minHeight: "250px",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: "40px",
          opacity: 0.4,
          background:
            "linear-gradient(90deg, rgba(56, 178, 172, 0.5) 0%, rgba(79, 70, 229, 0.5) 50%, rgba(6, 182, 212, 0.5) 100%)",
          clipPath:
            "polygon(0% 100%, 10% 65%, 25% 85%, 40% 55%, 55% 80%, 70% 60%, 85% 75%, 100% 60%, 100% 100%, 0% 100%)",
        }}
      />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          position: "relative",
          width: "100%",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 3,
            justifyContent: "center",
          }}
        >
          <Typography
            variant="h6"
            sx={{ fontWeight: 600, mb: 2, color: "primary.main" }}
          >
            {title}
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            position: "relative",
            width: "100%",
            height: "100%",
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
};

const Overview = () => {
  const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/chatbot`;
  const [colors] = useState(generateColorPalette());
  const [visitorCounts, setVisitorCounts] = useState({
    today: 0,
    lastWeek: 0,
    lastMonth: 0,
  });
  const [chatCounts, setChatCounts] = useState({
    today: 0,
    lastWeek: 0,
    lastMonth: 0,
  });
  const [visitData, setVisitData] = useState({
    weeklyVisits: 0,
    monthlyVisits: 0,
  });
  const [visitDevices, setVisitDevices] = useState({});
  const [userCountsTypeWise, setUserCountsTypeWise] = useState(null);
  const [dateRange, setDateRange] = useState({
    start: "",
    end: "",
  });
  const [isFilterApplied, setIsFilterApplied] = useState(false);

  const formatDateForAPI = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return `${date.getFullYear()}-${(date.getMonth() + 1)
      .toString()
      .padStart(2, "0")}-${date
      .getDate()
      .toString()
      .padStart(2, "0")}T00:00:00`;
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const requests = [
          axios.get(`${API_BASE_URL}/visitors-count`),
          axios.get(`${API_BASE_URL}/chat-counts`),
          axios.get(`${API_BASE_URL}/user-growth`),
          axios.get(`${API_BASE_URL}/visitors-by-device`),
        ];

        if (isFilterApplied && dateRange.start && dateRange.end) {
          requests.push(
            axios.get(`${API_BASE_URL}/user-counts-typewise`, {
              params: {
                startDate: formatDateForAPI(dateRange.start),
                endDate: formatDateForAPI(dateRange.end),
              },
            })
          );
        } else {
          requests.push(axios.get(`${API_BASE_URL}/user-counts-typewise`));
        }

        const [
          visitorsRes,
          chatCountsRes,
          visitsRes,
          devicesRes,
          userCountsRes,
        ] = await Promise.all(requests);

        if (visitorsRes.data?.success) setVisitorCounts(visitorsRes.data.data);
        if (chatCountsRes.data?.success) setChatCounts(chatCountsRes.data.data);
        if (visitsRes.data?.success) setVisitData(visitsRes.data.data);
        if (devicesRes.data?.success) setVisitDevices(devicesRes.data.data);
        if (userCountsRes?.data?.success)
          setUserCountsTypeWise(userCountsRes.data);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      }
    };

    fetchData();
  }, [API_BASE_URL, dateRange, isFilterApplied]);

  const commonChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: {
          font: {
            family: "'Inter', sans-serif",
            size: 12,
          },
          boxWidth: 15,
          padding: 15,
        },
      },
      tooltip: {
        enabled: true,
        backgroundColor: "rgba(255,255,255,0.9)",
        titleColor: "#111827",
        bodyColor: "#374151",
        borderColor: "rgba(0,0,0,0.1)",
        borderWidth: 1,
        padding: 10,
        boxWidth: 10,
        boxHeight: 10,
        cornerRadius: 4,
        bodyFont: {
          family: "'Inter', sans-serif",
        },
        titleFont: {
          family: "'Inter', sans-serif",
          weight: "bold",
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        title: {
          display: true,
          text: "Time Period",
          font: {
            size: 12,
          },
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: "rgba(0,0,0,0.05)",
        },
        title: {
          display: true,
          text: "Number of Users",
          font: {
            size: 12,
          },
        },
      },
    },
  };

  const generateDeviceDoughnutData = () => ({
    labels:
      Object.keys(visitDevices).length > 0
        ? Object.keys(visitDevices)
        : ["No Data"],
    datasets: [
      {
        data:
          Object.keys(visitDevices).length > 0
            ? Object.values(visitDevices)
            : [1],
        backgroundColor: colors.pieColors,
        borderWidth: 2,
        borderColor: "#ffffff",
      },
    ],
  });

  const generateAreaChartData = () => ({
    labels: ["Today", "Last Week", "Last Month"],
    datasets: [
      {
        label: "Chat Volume",
        data: [
          chatCounts?.today || 0,
          chatCounts?.lastWeek || 0,
          chatCounts?.lastMonth || 0,
        ],
        backgroundColor: colors.primaryLight,
        borderColor: colors.primary,
        borderWidth: 2,
        tension: 0.4,
        fill: true,
        pointBackgroundColor: colors.primary,
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  });

  const generateVisitorBarData = () => ({
    labels: ["Today", "Last Week", "Last Month"],
    datasets: [
      {
        label: "Visitors",
        data: [
          visitorCounts?.today || 0,
          visitorCounts?.lastWeek || 0,
          visitorCounts?.lastMonth || 0,
        ],
        backgroundColor: [colors.primary, colors.secondary, colors.info],
        borderWidth: 0,
        borderRadius: 6,
        barThickness: 20,
        maxBarThickness: 35,
      },
    ],
  });

  const generateGrowthComparisonData = () => ({
    labels: ["Weekly Growth", "Monthly Growth"],
    datasets: [
      {
        label: "User Growth",
        data: [visitData.weeklyVisits || 0, visitData.monthlyVisits || 0],
        backgroundColor: [colors.success, colors.secondary],
        borderWidth: 0,
        borderRadius: 6,
        barThickness: 40,
        maxBarThickness: 60,
      },
    ],
  });

  const generateUserTypeBarData = () => {
    if (!userCountsTypeWise) {
      return {
        labels: ["Today", "Last Week", "Last Month"],
        datasets: [
          {
            label: "Guest",
            data: [0, 0, 0],
            backgroundColor: colors.info,
          },
          {
            label: "Login",
            data: [0, 0, 0],
            backgroundColor: colors.secondary,
          },
        ],
      };
    }

    if (isFilterApplied && userCountsTypeWise.data.dateRange) {
      return {
        labels: ["Selected Date Range"],
        datasets: [
          {
            label: "Guest",
            data: [userCountsTypeWise.data.dateRange.guest || 0],
            backgroundColor: colors.info,
            borderColor: colors.success,
            borderWidth: 1,
            borderRadius: 4,
          },
          {
            label: "Login",
            data: [userCountsTypeWise.data.dateRange.login || 0],
            backgroundColor: colors.secondary,
            borderColor: colors.secondaryDark,
            borderWidth: 1,
            borderRadius: 4,
          },
        ],
      };
    }

    return {
      labels: ["Today", "Last Week", "Last Month"],
      datasets: [
        {
          label: "Guest",
          data: [
            userCountsTypeWise.data.today.guest || 0,
            userCountsTypeWise.data.lastWeek.guest || 0,
            userCountsTypeWise.data.lastMonth.guest || 0,
          ],
          backgroundColor: colors.info,
          borderColor: colors.success,
          borderWidth: 1,
          borderRadius: 4,
        },
        {
          label: "Login",
          data: [
            userCountsTypeWise.data.today.login || 0,
            userCountsTypeWise.data.lastWeek.login || 0,
            userCountsTypeWise.data.lastMonth.login || 0,
          ],
          backgroundColor: colors.secondary,
          borderColor: colors.secondaryDark,
          borderWidth: 1,
          borderRadius: 4,
        },
      ],
    };
  };

  const generateUserTrendData = () => {
    if (!userCountsTypeWise) {
      return {
        labels: ["Today", "Last Week", "Last Month"],
        datasets: [],
      };
    }

    if (isFilterApplied && userCountsTypeWise.data.dateRange) {
      return {
        labels: ["Selected Date Range"],
        datasets: [
          {
            label: "Guest Users",
            data: [userCountsTypeWise.data.dateRange.guest || 0],
            backgroundColor: colors.infoLight,
            borderColor: colors.info,
            borderWidth: 2,
            tension: 0.4,
            fill: true,
            pointBackgroundColor: colors.info,
            pointRadius: 4,
          },
          {
            label: "Login Users",
            data: [userCountsTypeWise.data.dateRange.login || 0],
            backgroundColor: colors.secondaryLight,
            borderColor: colors.secondary,
            borderWidth: 2,
            tension: 0.4,
            fill: true,
            pointBackgroundColor: colors.secondary,
            pointRadius: 4,
          },
        ],
      };
    }

    return {
      labels: ["Today", "Last Week", "Last Month"],
      datasets: [
        {
          label: "Guest Users",
          data: [
            userCountsTypeWise.data.today.guest || 0,
            userCountsTypeWise.data.lastWeek.guest || 0,
            userCountsTypeWise.data.lastMonth.guest || 0,
          ],
          backgroundColor: colors.infoLight,
          borderColor: colors.info,
          borderWidth: 2,
          tension: 0.4,
          fill: true,
          pointBackgroundColor: colors.info,
          pointRadius: 4,
        },
        {
          label: "Login Users",
          data: [
            userCountsTypeWise.data.today.login || 0,
            userCountsTypeWise.data.lastWeek.login || 0,
            userCountsTypeWise.data.lastMonth.login || 0,
          ],
          backgroundColor: colors.secondaryLight,
          borderColor: colors.secondary,
          borderWidth: 2,
          tension: 0.4,
          fill: true,
          pointBackgroundColor: colors.secondary,
          pointRadius: 4,
        },
      ],
    };
  };

  const handleDateChange = (e, type) => {
    setDateRange((prev) => ({
      ...prev,
      [type]: e.target.value,
    }));
  };

  const applyDateFilter = () => {
    if (dateRange.start && dateRange.end) {
      setIsFilterApplied(true);
    } else {
      setIsFilterApplied(false);
    }
  };

  const clearDateFilter = () => {
    setDateRange({ start: "", end: "" });
    setIsFilterApplied(false);
  };

  return (
    <Box sx={{ p: 4, bgcolor: "grey.100", minHeight: "100vh" }}>
      {/* First row of cards - 4 cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 3,
          mb: 3,
        }}
      >
        {/* New Visitors Card with Bar Chart */}
        <MetricCard title="New Visitors">
          <Box sx={{ width: "100%", height: "160px", mx: "auto" }}>
            <Bar
              data={generateVisitorBarData()}
              options={{
                ...commonChartOptions,
                scales: {
                  x: {
                    grid: {
                      display: false,
                    },
                  },
                  y: {
                    beginAtZero: true,
                    grid: {
                      color: "rgba(0,0,0,0.05)",
                    },
                  },
                },
              }}
            />
          </Box>
        </MetricCard>

        {/* Total Chat Card with Area Chart */}
        <MetricCard title="Chat Activity">
          <Box sx={{ width: "100%", height: "160px", mx: "auto" }}>
            <Line
              data={generateAreaChartData()}
              options={{
                ...commonChartOptions,
                scales: {
                  x: {
                    grid: {
                      display: false,
                    },
                  },
                  y: {
                    beginAtZero: true,
                    grid: {
                      color: "rgba(0,0,0,0.05)",
                    },
                  },
                },
              }}
            />
          </Box>
        </MetricCard>

        {/* User Growth Card with Horizontal Bar */}
        <MetricCard title="User Growth">
          <Box sx={{ width: "100%", height: "160px", mx: "auto" }}>
            <Bar
              data={generateGrowthComparisonData()}
              options={{
                ...commonChartOptions,
                indexAxis: "y",
                scales: {
                  x: {
                    beginAtZero: true,
                    grid: {
                      color: "rgba(0,0,0,0.05)",
                    },
                  },
                  y: {
                    grid: {
                      display: false,
                    },
                  },
                },
              }}
            />
          </Box>
        </MetricCard>

        {/* Visitors by Device Card with Doughnut Chart */}
        <MetricCard title="Visitors by Device">
          <Box sx={{ width: "100%", height: "160px", mx: "auto" }}>
            {Object.keys(visitDevices).length === 0 ? (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "160px",
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  Loading device data...
                </Typography>
              </Box>
            ) : (
              <Doughnut
                data={generateDeviceDoughnutData()}
                options={{
                  ...commonChartOptions,
                  cutout: "65%",
                  plugins: {
                    ...commonChartOptions.plugins,
                    legend: {
                      position: "right",
                      labels: {
                        font: {
                          size: 11,
                        },
                        boxWidth: 12,
                        padding: 10,
                      },
                    },
                  },
                }}
              />
            )}
          </Box>
        </MetricCard>
      </Box>

      {/* Second row of cards - 2 cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "repeat(2, 1fr)" },
          gap: 3,
          mb: 3,
        }}
      >
        {/* User Type Distribution Card */}
        <MetricCard title="User Type Distribution">
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              height: "100%",
            }}
          >
            {/* Date Filter Section */}
            <Box sx={{ mb: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  gap: 2,
                  mb: 2,
                }}
              >
                <Box sx={{ flex: 1 }}>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    component="label"
                    htmlFor="start-date"
                  >
                    Start Date
                  </Typography>
                  <TextField
                    id="start-date"
                    type="date"
                    fullWidth
                    size="small"
                    value={dateRange.start}
                    onChange={(e) => handleDateChange(e, "start")}
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    component="label"
                    htmlFor="end-date"
                  >
                    End Date
                  </Typography>
                  <TextField
                    id="end-date"
                    type="date"
                    fullWidth
                    size="small"
                    value={dateRange.end}
                    onChange={(e) => handleDateChange(e, "end")}
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                </Box>
              </Box>
              <Box sx={{ display: "flex", gap: 2 }}>
                <Button
                  variant="contained"
                  startIcon={<FilterAltIcon />}
                  onClick={applyDateFilter}
                  disabled={!dateRange.start || !dateRange.end}
                  fullWidth
                  sx={{
                    bgcolor: "primary.main",
                    "&:hover": { bgcolor: "primary.dark" },
                    "&:disabled": { bgcolor: "primary.light" },
                  }}
                >
                  Apply Filter
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<ClearIcon />}
                  onClick={clearDateFilter}
                  disabled={
                    !isFilterApplied && !dateRange.start && !dateRange.end
                  }
                  fullWidth
                  sx={{
                    color: "text.secondary",
                    borderColor: "grey.300",
                    "&:hover": { borderColor: "grey.400" },
                    "&:disabled": { color: "grey.400" },
                  }}
                >
                  Clear
                </Button>
              </Box>
            </Box>

            {/* Chart Section */}
            <Box sx={{ flex: 1, minHeight: "350px" }}>
              <Bar
                data={generateUserTypeBarData()}
                options={{
                  ...commonChartOptions,
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    ...commonChartOptions.plugins,
                    legend: {
                      ...commonChartOptions.plugins.legend,
                      position: "top",
                      labels: {
                        font: {
                          size: 12,
                        },
                        boxWidth: 12,
                        padding: 10,
                        usePointStyle: true,
                      },
                    },
                    tooltip: {
                      ...commonChartOptions.plugins.tooltip,
                      callbacks: {
                        label: function (context) {
                          let label = context.dataset.label || "";
                          if (label) {
                            label += ": ";
                          }
                          if (context.parsed.y !== null) {
                            label += context.parsed.y;
                          }
                          return label;
                        },
                      },
                    },
                  },
                  scales: {
                    x: {
                      stacked: true,
                      grid: {
                        display: false,
                      },
                    },
                    y: {
                      stacked: true,
                      beginAtZero: true,
                      grid: {
                        color: "rgba(0,0,0,0.05)",
                      },
                    },
                  },
                }}
              />
            </Box>
          </Box>
        </MetricCard>

        {/* User Trend Comparison Card */}
        <MetricCard title="User Trend Comparison">
          <Box sx={{ width: "100%", height: "100%", minHeight: "450px" }}>
            <Line
              data={generateUserTrendData()}
              options={{
                ...commonChartOptions,
                maintainAspectRatio: false,
                scales: {
                  x: {
                    grid: {
                      display: false,
                    },
                    title: {
                      display: true,
                      text: isFilterApplied ? "Date Range" : "Time Period",
                      font: {
                        size: 12,
                      },
                    },
                  },
                  y: {
                    beginAtZero: true,
                    grid: {
                      color: "rgba(0,0,0,0.05)",
                    },
                    title: {
                      display: true,
                      text: "Number of Users",
                      font: {
                        size: 12,
                      },
                    },
                  },
                },
              }}
            />
          </Box>
        </MetricCard>
      </Box>
    </Box>
  );
};

export default Overview;
