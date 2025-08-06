import React, { useState, useEffect } from "react";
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
import { Box, Button, TextField, Typography, useTheme } from "@mui/material";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import ClearIcon from "@mui/icons-material/Clear";
import {
  getChatbotVisitorCounts,
  getChatbotChatCounts,
  getChatbotUserGrowth,
  getChatbotVisitorByDevice,
  getChatbotVisitorTypewise,
} from "@/lib/axiosApiServices";
import {
  teal,
  indigo,
  green,
  red,
  orange,
  lightBlue,
} from "@mui/material/colors";
import { useTranslation } from "react-i18next";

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

const generateColorPalette = () => {
  return {
    primary: teal[500],
    primaryLight: teal[300],
    primaryDark: teal[700],
    secondary: indigo[600],
    secondaryLight: indigo[300],
    secondaryDark: indigo[700],
    success: green[600],
    successLight: green[300],
    danger: red[600],
    dangerLight: red[300],
    warning: orange[600],
    warningLight: orange[300],
    info: lightBlue[600],
    infoLight: lightBlue[300],
    barColors: [teal[500], indigo[600], orange[600], lightBlue[600]],
    pieColors: [teal[500], indigo[600], red[600], green[600], orange[600]],
  };
};

const MetricCard = ({ title, children }) => {
  const theme = useTheme();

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
          background: `linear-gradient(90deg, ${theme.palette.primary.light} 0%, ${theme.palette.secondary.main} 50%, ${theme.palette.info.main} 100%)`,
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
  const { t } = useTranslation();
  const theme = useTheme();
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
          getChatbotVisitorCounts(),
          getChatbotChatCounts(),
          getChatbotUserGrowth(),
          getChatbotVisitorByDevice(),
        ];

        if (isFilterApplied && dateRange.start && dateRange.end) {
          requests.push(
            getChatbotVisitorTypewise({
              startDate: formatDateForAPI(dateRange.start),
              endDate: formatDateForAPI(dateRange.end),
            })
          );
        } else {
          requests.push(getChatbotVisitorTypewise());
        }

        const [
          visitorsRes,
          chatCountsRes,
          visitsRes,
          devicesRes,
          userCountsRes,
        ] = await Promise.all(requests);

        if (visitorsRes?.success) setVisitorCounts(visitorsRes.data);
        if (chatCountsRes?.success) setChatCounts(chatCountsRes.data);
        if (visitsRes?.success) setVisitData(visitsRes.data);
        if (devicesRes?.success) setVisitDevices(devicesRes.data);
        if (userCountsRes?.success) setUserCountsTypeWise(userCountsRes);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      }
    };

    fetchData();
  }, [dateRange, isFilterApplied]);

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
          color: theme.palette.text.primary,
        },
      },
      tooltip: {
        enabled: true,
        backgroundColor: theme.palette.background.paper,
        titleColor: theme.palette.text.primary,
        bodyColor: theme.palette.text.secondary,
        borderColor: theme.palette.divider,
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
        ticks: {
          color: theme.palette.text.secondary,
        },
        title: {
          display: true,
          text: t("Time Period"),
          font: {
            size: 12,
          },
          color: theme.palette.text.secondary,
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: theme.palette.divider,
        },
        ticks: {
          color: theme.palette.text.secondary,
        },
        title: {
          display: true,
          text: t("Number of Users"),
          font: {
            size: 12,
          },
          color: theme.palette.text.secondary,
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
        borderColor: theme.palette.background.paper,
      },
    ],
  });

  const generateAreaChartData = () => ({
    labels: [t("Today"), t("Last Week"), t("Last Month")],
    datasets: [
      {
        label: t("Chat Volume"),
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
        pointBorderColor: theme.palette.background.paper,
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  });

  const generateVisitorBarData = () => ({
    labels: [t("Today"), t("Last Week"), t("Last Month")],
    datasets: [
      {
        label: t("Visitors"),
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
    labels: [t("Weekly Growth"), t("Monthly Growth")],
    datasets: [
      {
        label: t("User Growth"),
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
        labels: [t("Today"), t("Last Week"), t("Last Month")],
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
      labels: [t("Today"), t("Last Week"), t("Last Month")],
      datasets: [
        {
          label: t("Guest"),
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
          label: t("Login"),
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
        labels: [t("Today"), t("Last Week"), t("Last Month")],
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
      labels: [t("Today"), t("Last Week"), t("Last Month")],
      datasets: [
        {
          label: t("Guest Users"),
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
          label: t("Login Users"),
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
    <Box sx={{ p: 2, bgcolor: "background.default", minHeight: "100vh" }}>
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
        <MetricCard title={t("New Visitors")}>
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
                      color: theme.palette.divider,
                    },
                  },
                },
              }}
            />
          </Box>
        </MetricCard>

        {/* Total Chat Card with Area Chart */}
        <MetricCard title={t("Chat Activity")}>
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
                      color: theme.palette.divider,
                    },
                  },
                },
              }}
            />
          </Box>
        </MetricCard>

        {/* User Growth Card with Horizontal Bar */}
        <MetricCard title={t("User Growth")}>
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
                      color: theme.palette.divider,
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
        <MetricCard title={t("Visitors by Device")}>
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
                        color: theme.palette.text.primary,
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
        <MetricCard title={t("User Type Distribution")}>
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
                    {t("Start Date")}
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
                    {t("End Date")}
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
                >
                  {t("Apply Filter")}
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<ClearIcon />}
                  onClick={clearDateFilter}
                  disabled={
                    !isFilterApplied && !dateRange.start && !dateRange.end
                  }
                  fullWidth
                >
                  {t("Clear")}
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
                        color: theme.palette.divider,
                      },
                    },
                  },
                }}
              />
            </Box>
          </Box>
        </MetricCard>

        {/* User Trend Comparison Card */}
        <MetricCard title={t("User Trend Comparison")}>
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
                      text: isFilterApplied
                        ? t("Date Range")
                        : t("Time Period"),
                      font: {
                        size: 12,
                      },
                    },
                  },
                  y: {
                    beginAtZero: true,
                    grid: {
                      color: theme.palette.divider,
                    },
                    title: {
                      display: true,
                      text: t("Number of Users"),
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
