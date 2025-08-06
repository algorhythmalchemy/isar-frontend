import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Tabs,
  Tab,
  Box,
  Chip,
  Divider,
  useTheme,
  Avatar,
  LinearProgress,
  useMediaQuery,
  Button,
  CircularProgress,
} from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Event as EventIcon,
  School as SchoolIcon,
  CheckCircle as CheckCircleIcon,
} from "@mui/icons-material";
import { useRouter } from "next/router";
import routes from "@/utils/routes";
import { getDashboardStatistics } from "@/lib/axiosApiServices";
import { useTranslation } from "react-i18next";

const AdminDashboard = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("all");
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const [showAllActivities, setShowAllActivities] = useState(false);
  const handleTabChange = (event, newValue) => setActiveTab(newValue);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const responseData = await getDashboardStatistics();
        const response = responseData.data.dashboard;
        if (response && response.success) {
          const transformedData = {
            cards: [
              // First card - Total IRBA
              {
                ...response.data.cards[0],
                title: "Total IRBA",
                bgColor: theme.palette.warning.main,
                icon: <SchoolIcon />,
                college: response.data.cards[0].college,
                university: response.data.cards[0].university,
                value: response.data.cards[0].value,
              },
              // Second card - Total ISAR
              {
                ...response.data.cards[1],
                title: "Total ISAR",
                bgColor: theme.palette.success.main,
                icon: <CheckCircleIcon />,
                college: response.data.cards[1].college,
                university: response.data.cards[1].university,
                value: response.data.cards[1].value,
              },

              ...response.data.cards.slice(2).map((card) => ({
                ...card,
                bgColor: theme.palette.info.main,
                icon: <EventIcon />,
              })),
            ],
            registrationData: response.data.registrationData,
            recentActivities: response.data.recentActivities,
            institutionDistribution: response.data.institutionDistribution || [
              {
                name: "College",
                value: response.data.registrationData.all.total[0],
              },
              {
                name: "University",
                value: response.data.registrationData.all.total[1],
              },
            ],
          };
          setDashboardData(transformedData);
        } else {
          setError("Failed to fetch dashboard data");
        }
      } catch (err) {
        setError(err.message || "An error occurred while fetching data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const COLORS = [
    theme.palette.primary.main,
    theme.palette.secondary.main,
    theme.palette.info.main,
  ];

  const renderBarChart = (data) => {
    if (!data) return null;

    const chartData = data.labels.map((label, index) => ({
      name: label,
      "New Registration": data.newRegistration[index],
      Total: data.total[index],
    }));

    return (
      <ResponsiveContainer width="100%" height={isSmallScreen ? 200 : 280}>
        <BarChart
          data={chartData}
          margin={{
            top: 20,
            right: isSmallScreen ? 10 : 20,
            left: isSmallScreen ? 0 : 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis dataKey="name" />
          <YAxis />
          <RechartsTooltip
            contentStyle={{
              backgroundColor: theme.palette.background.default,
              borderColor: theme.palette.divider,
              borderRadius: theme.shape.borderRadius,
              boxShadow: theme.shadows[2],
            }}
          />
          <Legend />
          <Bar
            dataKey="New Registration"
            fill={theme.palette.primary.main}
            radius={[4, 4, 0, 0]}
            animationDuration={1500}
          />
          <Bar
            dataKey="Total"
            fill={theme.palette.secondary.main}
            radius={[4, 4, 0, 0]}
            animationDuration={1500}
          />
        </BarChart>
      </ResponsiveContainer>
    );
  };

  const renderPieChart = () => {
    if (!dashboardData) return null;

    const data =
      dashboardData.institutionDistribution.length > 0
        ? dashboardData.institutionDistribution
        : [
            {
              name: "College",
              value: dashboardData.registrationData.all.total[0],
            },
            {
              name: "University",
              value: dashboardData.registrationData.all.total[1],
            },
          ];

    return (
      <ResponsiveContainer width="100%" height={isSmallScreen ? 200 : 250}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={isSmallScreen ? 70 : 90}
            fill={theme.palette.warning.main}
            dataKey="value"
            label={({
              cx,
              cy,
              midAngle,
              innerRadius,
              outerRadius,
              percent,
              index,
              name,
            }) => {
              const RADIAN = Math.PI / 180;
              const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
              const x = cx + radius * Math.cos(-midAngle * RADIAN);
              const y = cy + radius * Math.sin(-midAngle * RADIAN);

              return (
                <text
                  x={x}
                  y={y}
                  fill={theme.palette.common.white}
                  textAnchor="middle"
                  dominantBaseline="central"
                  style={{
                    fontSize: isSmallScreen ? "10px" : "12px",
                    fontWeight: 500,
                  }}
                >
                  {`${(percent * 100).toFixed(0)}%`}
                </text>
              );
            }}
            animationDuration={1500}
            animationEasing="ease-out"
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <RechartsTooltip
            contentStyle={{
              backgroundColor: theme.palette.background.default,
              borderColor: theme.palette.divider,
              borderRadius: theme.shape.borderRadius,
              boxShadow: theme.shadows[2],
            }}
          />
          <Legend
            layout="horizontal"
            verticalAlign="bottom"
            align="center"
            wrapperStyle={{
              paddingTop: isSmallScreen ? "10px" : "20px",
              fontSize: isSmallScreen ? "12px" : "14px",
              color: theme.palette.text.primary,
            }}
            formatter={(value, entry, index) => (
              <span style={{ color: theme.palette.text.primary }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    );
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          flexDirection: "column",
        }}
      >
        <Typography color="error" variant="h6">
          {error}
        </Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={() => window.location.reload()}
          sx={{ mt: 2 }}
        >
          Retry
        </Button>
      </Box>
    );
  }

  if (!dashboardData) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <Typography variant="h6">No data available</Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        p: isSmallScreen ? 2 : 3,
        width: "100%",
        backgroundColor: theme.palette.grey[50],
        overflowX: "hidden",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Main Content Area */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          maxWidth: 1800,
          mx: "auto",
          width: "100%",
          px: isSmallScreen ? 2 : 4,
        }}
      >
        {/* Top Row - Stats Cards */}
        <Grid
          container
          spacing={isSmallScreen ? 2 : 3}
          sx={{
            mb: isSmallScreen ? 2 : 3,
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
          }}
        >
          {/* First Card - Total IRBA */}
          <Grid
            size={{ xs: 12, sm: 6, md: 4 }}
            key="irba-card"
            sx={{
              display: "flex",
              flexDirection: "column",
              minWidth: isSmallScreen ? "100%" : "48%",
            }}
          >
            <Card
              sx={{
                height: "100%",
                minHeight: isSmallScreen ? "180px" : "220px",
                boxShadow: theme.shadows[1],
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: theme.shadows[3],
                },
                borderRadius: "12px",
                background: `linear-gradient(135deg, ${theme.palette.warning.main} 0%, ${theme.palette.background.paper} 100%)`,
                position: "relative",
                overflow: "hidden",
                "&:before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "4px",
                  backgroundColor: theme.palette.warning.main,
                },
              }}
            >
              <CardContent
                sx={{
                  p: isSmallScreen ? 2 : 3,
                  position: "relative",
                  zIndex: 1,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                {/* Card content for IRBA */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    mb: 1,
                  }}
                >
                  <Box>
                    <Typography
                      variant="subtitle1"
                      color="text.secondary"
                      gutterBottom
                      sx={{
                        fontWeight: 600,
                        fontSize: isSmallScreen ? "0.875rem" : "1rem",
                        color: theme.palette.getContrastText(
                          theme.palette.warning.main
                        ),
                      }}
                    >
                      {t("Total IRBA")}
                    </Typography>
                    <Typography
                      variant={isSmallScreen ? "h4" : "h3"}
                      component="div"
                      sx={{
                        fontWeight: 700,
                        color: theme.palette.getContrastText(
                          theme.palette.warning.main
                        ),
                        lineHeight: 1.2,
                      }}
                    >
                      {dashboardData.cards[0]?.value || 0}
                    </Typography>
                  </Box>
                  <Avatar
                    sx={{
                      bgcolor: theme.palette.background.paper,
                      color: theme.palette.warning.main,
                      width: isSmallScreen ? 40 : 44,
                      height: isSmallScreen ? 40 : 44,
                      boxShadow: theme.shadows[1],
                    }}
                  >
                    <SchoolIcon fontSize={isSmallScreen ? "medium" : "large"} />
                  </Avatar>
                </Box>

                {/* College/University stats */}
                <Box sx={{ mb: 1 }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 0.5,
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: isSmallScreen ? "0.75rem" : "0.875rem",
                        color: theme.palette.getContrastText(
                          theme.palette.warning.main
                        ),
                        opacity: 0.9,
                      }}
                    >
                      {t("College")}
                    </Typography>
                    <Typography
                      variant="body2"
                      fontWeight="bold"
                      sx={{
                        fontSize: isSmallScreen ? "0.875rem" : "1rem",
                        color: theme.palette.getContrastText(
                          theme.palette.warning.main
                        ),
                      }}
                    >
                      {dashboardData.cards[0]?.college || 0}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: isSmallScreen ? "0.75rem" : "0.875rem",
                        color: theme.palette.getContrastText(
                          theme.palette.warning.main
                        ),
                        opacity: 0.9,
                      }}
                    >
                      {t("University")}
                    </Typography>
                    <Typography
                      variant="body2"
                      fontWeight="bold"
                      sx={{
                        fontSize: isSmallScreen ? "0.875rem" : "1rem",
                        color: theme.palette.getContrastText(
                          theme.palette.warning.main
                        ),
                      }}
                    >
                      {dashboardData.cards[0]?.university || 0}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <LinearProgress
                    variant="determinate"
                    value={
                      (dashboardData.cards[0]?.college /
                        (dashboardData.cards[0]?.value || 1)) *
                      100
                    }
                    sx={{
                      flexGrow: 1,
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: "rgba(255,255,255,0.2)",
                      "& .MuiLinearProgress-bar": {
                        backgroundColor: theme.palette.getContrastText(
                          theme.palette.warning.main
                        ),
                      },
                    }}
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Second Card - Total ISAR */}
          <Grid
            size={{ xs: 12, sm: 6, md: 4 }}
            key="isar-card"
            sx={{
              display: "flex",
              flexDirection: "column",
              minWidth: isSmallScreen ? "100%" : "48%",
            }}
          >
            <Card
              sx={{
                height: "100%",
                minHeight: isSmallScreen ? "180px" : "220px",
                boxShadow: theme.shadows[1],
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: theme.shadows[3],
                },
                borderRadius: "12px",
                background: `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.background.paper} 100%)`,
                position: "relative",
                overflow: "hidden",
                "&:before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "4px",
                  backgroundColor: theme.palette.success.main,
                },
              }}
            >
              <CardContent
                sx={{
                  p: isSmallScreen ? 2 : 3,
                  position: "relative",
                  zIndex: 1,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                {/* Card content for ISAR */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    mb: 1,
                  }}
                >
                  <Box>
                    <Typography
                      variant="subtitle1"
                      color="text.secondary"
                      gutterBottom
                      sx={{
                        fontWeight: 600,
                        fontSize: isSmallScreen ? "0.875rem" : "1rem",
                        color: theme.palette.getContrastText(
                          theme.palette.success.main
                        ),
                      }}
                    >
                      {t("Total ISAR")}
                    </Typography>
                    <Typography
                      variant={isSmallScreen ? "h4" : "h3"}
                      component="div"
                      sx={{
                        fontWeight: 700,
                        color: theme.palette.getContrastText(
                          theme.palette.success.main
                        ),
                        lineHeight: 1.2,
                      }}
                    >
                      {dashboardData.cards[1]?.value || 0}
                    </Typography>
                  </Box>
                  <Avatar
                    sx={{
                      bgcolor: theme.palette.background.paper,
                      color: theme.palette.success.main,
                      width: isSmallScreen ? 40 : 44,
                      height: isSmallScreen ? 40 : 44,
                      boxShadow: theme.shadows[1],
                    }}
                  >
                    <CheckCircleIcon
                      fontSize={isSmallScreen ? "medium" : "large"}
                    />
                  </Avatar>
                </Box>

                {/* College/University stats */}
                <Box sx={{ mb: 1 }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 0.5,
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: isSmallScreen ? "0.75rem" : "0.875rem",
                        color: theme.palette.getContrastText(
                          theme.palette.success.main
                        ),
                        opacity: 0.9,
                      }}
                    >
                      {t("College")}
                    </Typography>
                    <Typography
                      variant="body2"
                      fontWeight="bold"
                      sx={{
                        fontSize: isSmallScreen ? "0.875rem" : "1rem",
                        color: theme.palette.getContrastText(
                          theme.palette.success.main
                        ),
                      }}
                    >
                      {dashboardData.cards[1]?.college || 0}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: isSmallScreen ? "0.75rem" : "0.875rem",
                        color: theme.palette.getContrastText(
                          theme.palette.success.main
                        ),
                        opacity: 0.9,
                      }}
                    >
                      {t("University")}
                    </Typography>
                    <Typography
                      variant="body2"
                      fontWeight="bold"
                      sx={{
                        fontSize: isSmallScreen ? "0.875rem" : "1rem",
                        color: theme.palette.getContrastText(
                          theme.palette.success.main
                        ),
                      }}
                    >
                      {dashboardData.cards[1]?.university || 0}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <LinearProgress
                    variant="determinate"
                    value={
                      (dashboardData.cards[1]?.college /
                        (dashboardData.cards[1]?.value || 1)) *
                      100
                    }
                    sx={{
                      flexGrow: 1,
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: "rgba(255,255,255,0.2)",
                      "& .MuiLinearProgress-bar": {
                        backgroundColor: theme.palette.getContrastText(
                          theme.palette.success.main
                        ),
                      },
                    }}
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Bottom Row - Three Cards */}
        <Grid
          container
          spacing={isSmallScreen ? 2 : 3}
          sx={{
            flex: 1,
            width: "100%",
          }}
        >
          {/* Registration Overview */}
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Card
              sx={{
                height: "100%",
                minHeight: "250px",
                boxShadow: theme.shadows[1],
                borderRadius: "12px",
                transition: "box-shadow 0.3s ease",
                "&:hover": { boxShadow: theme.shadows[3] },
              }}
            >
              <CardContent
                sx={{
                  p: isSmallScreen ? 2 : 3,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: isSmallScreen ? 1 : 2,
                  }}
                >
                  <Typography
                    variant="h6"
                    component="h2"
                    sx={{
                      fontWeight: 600,
                      fontSize: isSmallScreen ? "1rem" : "1.25rem",
                    }}
                  >
                    {t("Registration Overview")}
                  </Typography>
                </Box>

                <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 1 }}>
                  <Tabs
                    value={activeTab}
                    onChange={handleTabChange}
                    aria-label="registration tabs"
                    variant={isSmallScreen ? "scrollable" : "standard"}
                    scrollButtons="auto"
                    allowScrollButtonsMobile
                    sx={{
                      minHeight: "36px",
                      "& .MuiTab-root": {
                        minWidth: "unset",
                        px: isSmallScreen ? 1 : 1.5,
                        fontSize: isSmallScreen ? "0.65rem" : "0.75rem",
                        textTransform: "capitalize",
                        fontWeight: 500,
                        minHeight: "36px",
                      },
                      "& .Mui-selected": {
                        color: theme.palette.primary.main,
                        fontWeight: 600,
                      },
                    }}
                  >
                    <Tab label={t("All")} value="all" />
                    <Tab label={t("Today")} value="today" />
                    <Tab label={t("Last Week")} value="lastWeek" />
                    <Tab label={t("Last Month")} value="lastMonth" />
                  </Tabs>
                </Box>

                <Box
                  sx={{
                    flex: 1,
                    mt: 1,
                    minHeight: isSmallScreen ? "180px" : "220px",
                  }}
                >
                  {renderBarChart(dashboardData.registrationData[activeTab])}
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Institution Distribution */}
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Card
              sx={{
                height: "100%",
                minHeight: "250px",
                boxShadow: theme.shadows[1],
                borderRadius: "12px",
                transition: "box-shadow 0.3s ease",
                "&:hover": { boxShadow: theme.shadows[3] },
              }}
            >
              <CardContent
                sx={{
                  p: isSmallScreen ? 2 : 3,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {/* <Typography
                  variant="h6"
                  component="h2"
                  sx={{
                    fontWeight: 600,
                    fontSize: isSmallScreen ? "1rem" : "1.25rem",
                    mb: isSmallScreen ? 1 : 2,
                  }}
                >
                  Institution Distribution
                </Typography> */}

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: isSmallScreen ? 1 : 2,
                  }}
                >
                  <Typography
                    variant="h6"
                    component="h2"
                    sx={{
                      fontWeight: 600,
                      fontSize: isSmallScreen ? "1rem" : "1.25rem",
                    }}
                  >
                    {t("Institution Distribution")}
                  </Typography>
                  <Button
                    size="small"
                    color="primary"
                    sx={{
                      textTransform: "none",
                      fontSize: isSmallScreen ? "0.75rem" : "0.875rem",
                    }}
                    onClick={() => {
                      router.push(routes.ALLINSTITUTES);
                    }}
                  >
                    {t("View All Institution")}
                  </Button>
                </Box>

                {renderPieChart()}
                <Box
                  sx={{
                    mt: 1,
                    display: "flex",
                    justifyContent: "center",
                    flexWrap: "wrap",
                    gap: 1,
                  }}
                >
                  {["College", "University"].map((label, index) => (
                    <Chip
                      key={label}
                      label={label}
                      size="small"
                      sx={{
                        backgroundColor: COLORS[index % COLORS.length],
                        color: theme.palette.getContrastText(
                          COLORS[index % COLORS.length]
                        ),
                        fontSize: isSmallScreen ? "0.625rem" : "0.75rem",
                      }}
                    />
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Notifications (10 activities) */}
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Card
              sx={{
                height: "100%",
                minHeight: "250px",
                boxShadow: theme.shadows[1],
                borderRadius: "12px",
                transition: "box-shadow 0.3s ease",
                "&:hover": { boxShadow: theme.shadows[3] },
              }}
            >
              <CardContent
                sx={{
                  p: isSmallScreen ? 2 : 3,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: isSmallScreen ? 1 : 2,
                  }}
                >
                  <Typography
                    variant="h6"
                    component="h2"
                    sx={{
                      fontWeight: 600,
                      fontSize: isSmallScreen ? "1rem" : "1.25rem",
                    }}
                  >
                    {t("Notifications")}
                  </Typography>
                  <Button
                    size="small"
                    color="primary"
                    sx={{
                      textTransform: "none",
                      fontSize: isSmallScreen ? "0.75rem" : "0.875rem",
                    }}
                    onClick={() => setShowAllActivities(!showAllActivities)}
                    disabled={dashboardData.recentActivities.length <= 5}
                  >
                    {showAllActivities ? t("Show less") : t("View All")}
                  </Button>
                </Box>
                <Box
                  sx={{
                    flex: 1,
                    maxHeight: "100%",
                    overflow: "auto",
                    pr: 1,
                    "&::-webkit-scrollbar": { width: "6px" },
                    "&::-webkit-scrollbar-track": {
                      background: theme.palette.action.hover,
                      borderRadius: "3px",
                    },
                    "&::-webkit-scrollbar-thumb": {
                      background: theme.palette.action.disabled,
                      borderRadius: "3px",
                    },
                  }}
                >
                  {dashboardData.recentActivities.length > 0 ? (
                    (showAllActivities
                      ? dashboardData.recentActivities
                      : dashboardData.recentActivities.slice(0, 5)
                    ).map((activity) => (
                      <Box
                        key={activity.id}
                        sx={{
                          mb: 1.5,
                          cursor: "pointer",
                          transition: "background-color 0.2s",
                          borderRadius: "8px",
                          p: 1,
                          backgroundColor: activity.unread
                            ? theme.palette.action.selected
                            : "transparent",
                          "&:hover": {
                            backgroundColor: theme.palette.action.hover,
                          },
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "flex-start",
                          }}
                        >
                          <Avatar
                            sx={{
                              bgcolor:
                                activity.type === "college"
                                  ? theme.palette.info.main
                                  : theme.palette.warning.main,
                              width: isSmallScreen ? 32 : 36,
                              height: isSmallScreen ? 32 : 36,
                              mr: 1.5,
                            }}
                          >
                            {activity.type === "college" ? (
                              <SchoolIcon fontSize="small" />
                            ) : (
                              <EventIcon fontSize="small" />
                            )}
                          </Avatar>
                          <Box sx={{ flex: 1 }}>
                            <Typography
                              variant="body2"
                              fontWeight="medium"
                              sx={{
                                fontSize: isSmallScreen
                                  ? "0.75rem"
                                  : "0.875rem",
                                lineHeight: 1.4,
                              }}
                            >
                              {t(activity.title)}
                              {/* {activity.title} */}
                              {activity.unread && (
                                <Box
                                  component="span"
                                  sx={{
                                    display: "inline-block",
                                    width: "6px",
                                    height: "6px",
                                    borderRadius: "50%",
                                    backgroundColor: theme.palette.primary.main,
                                    ml: 1,
                                    verticalAlign: "middle",
                                  }}
                                />
                              )}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{
                                fontSize: isSmallScreen ? "0.65rem" : "0.75rem",
                                display: "block",
                                mt: 0.25,
                              }}
                            >
                              {activity.time}
                            </Typography>
                          </Box>
                        </Box>
                        <Divider
                          sx={{
                            mt: 1,
                            borderColor: theme.palette.divider,
                            opacity: 0.5,
                          }}
                        />
                      </Box>
                    ))
                  ) : (
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        height: "100%",
                        minHeight: "150px",
                      }}
                    >
                      <Typography variant="body2" color="text.secondary">
                        No recent activities
                      </Typography>
                    </Box>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};
export default AdminDashboard;
