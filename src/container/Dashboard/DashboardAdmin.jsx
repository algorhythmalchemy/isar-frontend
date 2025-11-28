import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Tabs,
  Tab,
  Box,
  useTheme,
  Avatar,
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
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";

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
  const isXL = useMediaQuery(theme.breakpoints.up("xl"));
  const isLG = useMediaQuery(theme.breakpoints.only("lg"));
  const sliceCount = isXL ? 4 : isLG ? 3 : 2;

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

  const COLORS = ["#162F6A", "#5279D7"];

  const renderBarChart = (data) => {
    if (!data) return null;

    const chartData = data.labels.map((label, index) => ({
      name: label,
      "New Registration": data.newRegistration[index],
      Total: data.total[index],
    }));

    return (
      <ResponsiveContainer width="100%" height={isSmallScreen ? 200 : 190}>
        <BarChart
          data={chartData}
          barSize={isSmallScreen ? 20 : 15} // ⬅️ Resize bar here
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
            cursor={{ fill: "#f6f6f6" }}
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
            fill={"#FFC107"}
            radius={[4, 4, 0, 0]}
            animationDuration={1500}
          />
          <Bar
            dataKey="Total"
            fill={"#162F6A"}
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
      <ResponsiveContainer width="100%" height={isSmallScreen ? 200 : 190}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={isSmallScreen ? 70 : 75}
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
        backgroundColor: "transparent",
        overflowX: "hidden",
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
        }}
      >
        {/* Top Row - Stats Cards */}
        <Grid
          container
          spacing={isSmallScreen ? 2 : 3}
          sx={{
            mb: isSmallScreen ? 2 : 3,
            alignItems: "center",
          }}
        >
          {/* First Card - Total IRBA */}
          <Grid
            size={{ xs: 12, sm: 6, md: 4 }}
            key="irba-card"
            sx={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Card
              variant="outlined"
              sx={{
                backgroundColor: "transparent",
                height: "100%",
                border: `2px solid #162f4b`,
                borderRadius: 3,
                position: "relative",
                overflow: "hidden",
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
                      variant="h6"
                      color="text.secondary"
                      gutterBottom
                    >
                      {t("Total IRBA")}
                    </Typography>
                    <Typography variant={isSmallScreen ? "h4" : "h1"}>
                      {dashboardData.cards[0]?.value || 0}
                    </Typography>
                  </Box>
                  <img
                    src="/dashboardImages/checkImage.png"
                    alt="IRBA Icon"
                    style={{
                      width: 40,
                      height: 40,
                      objectFit: "contain",
                    }}
                  />
                </Box>

                {/* College/University stats */}
                <Box sx={{ mb: 1 }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography
                      gutterBottom
                      variant="h6"
                      sx={{
                        color: theme.palette.getContrastText(
                          theme.palette.warning.main
                        ),
                        opacity: 0.9,
                      }}
                    >
                      {t("College")}
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{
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
                      variant="h6"
                      sx={{
                        color: theme.palette.getContrastText(
                          theme.palette.warning.main
                        ),
                        opacity: 0.9,
                      }}
                    >
                      {t("University")}
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{
                        color: theme.palette.getContrastText(
                          theme.palette.warning.main
                        ),
                      }}
                    >
                      {dashboardData.cards[0]?.university || 0}
                    </Typography>
                  </Box>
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
            }}
          >
            <Card
              variant="outlined"
              sx={{
                height: "100%",
                backgroundColor: "transparent",

                border: `2px solid #162f4b`,

                borderRadius: 3,

                position: "relative",
                overflow: "hidden",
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
                      variant="h6"
                      color="text.secondary"
                      gutterBottom
                    >
                      {t("Total ISAR")}
                    </Typography>
                    <Typography variant={isSmallScreen ? "h4" : "h1"}>
                      {dashboardData.cards[1]?.value || 0}
                    </Typography>
                  </Box>
                  <img
                    src="/dashboardImages/checkImage.png"
                    alt="ISAR Icon"
                    style={{
                      width: 40,
                      height: 40,
                      objectFit: "contain",
                    }}
                  />
                </Box>

                {/* College/University stats */}
                <Box sx={{ mb: 1 }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      // mb: 0.5,
                    }}
                  >
                    <Typography
                      variant="h6"
                      gutterBottom
                      sx={{
                        color: theme.palette.getContrastText(
                          theme.palette.warning.main
                        ),
                        opacity: 0.9,
                      }}
                    >
                      {t("College")}
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{
                        color: theme.palette.getContrastText(
                          theme.palette.warning.main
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
                      variant="h6"
                      sx={{
                        color: theme.palette.getContrastText(
                          theme.palette.warning.main
                        ),
                        opacity: 0.9,
                      }}
                    >
                      {t("University")}
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{
                        color: theme.palette.getContrastText(
                          theme.palette.warning.main
                        ),
                      }}
                    >
                      {dashboardData.cards[1]?.university || 0}
                    </Typography>
                  </Box>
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
          <Grid size={{ xs: 12, sm: 6, md: 6, lg: 4, xl: 4 }}>
            <Card
              variant="outlined"
              sx={{
                borderRadius: 3,
                border: `2px solid #162f4b`,
              }}
            >
              <CardContent
                sx={{
                  p: isSmallScreen ? 2 : 3,
                  // height: "100%",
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
                  <Typography variant="h6">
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
          <Grid size={{ xs: 12, sm: 6, md: 6, lg: 4, xl: 4 }}>
            <Card
              variant="outlined"
              sx={{
                borderRadius: 3,
                border: `2px solid #162f4b`,
                height: "auto",
                backgroundColor: "transparent",
                height: "auto",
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
                  <Typography variant="h6">
                    {t("Institution Distribution")}
                  </Typography>
                </Box>

                {renderPieChart()}
                <Box
                  sx={{
                    mt: 2,
                    mb: 5,
                    display: "flex",
                    justifyContent: "center",
                    flexWrap: "wrap",
                    gap: 1,
                  }}
                >
                  <Button
                    variant="outlined"
                    size="small"
                    color="primary"
                    sx={{
                      textTransform: "none",
                      borderRadius: 2,
                    }}
                    onClick={() => {
                      router.push(routes.ALLINSTITUTES);
                    }}
                  >
                    {t("View All Institution")}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Notifications (10 activities) */}
          <Grid size={{ xs: 12, sm: 6, md: 6, lg: 4, xl: 4 }}>
            <Card
              variant="outlined"
              sx={{
                borderRadius: 3,
                border: `2px solid #162f4b`,
                height: "auto",

                height: "auto",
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
                    variant="outlined"
                    size="small"
                    color="primary"
                    sx={{
                      textTransform: "none",
                      fontSize: isSmallScreen ? "0.75rem" : "0.875rem",
                      borderRadius: 2,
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
                      : dashboardData.recentActivities.slice(0, sliceCount)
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
                              bgcolor: "#EDEEFC",

                              width: isSmallScreen ? 32 : 36,
                              height: isSmallScreen ? 32 : 36,
                              mr: 1.5,
                            }}
                          >
                            <NotificationsNoneIcon
                              fontSize="small"
                              sx={{ color: "#162f4b" }}
                            />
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
