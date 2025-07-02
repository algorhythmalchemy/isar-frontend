import React, { useState } from "react";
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
  ArrowUpward as ArrowUpwardIcon,
  ArrowDownward as ArrowDownwardIcon,
} from "@mui/icons-material";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("all");
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  // Sample data for the dashboard
  const dashboardData = {
    cards: [
      {
        title: "Total IRBA",
        value: 12,
        college: 8,
        university: 4,
        bgColor: theme.palette.warning.main,
        icon: <SchoolIcon />,
        trend: "up",
        trendValue: "12%",
      },
      {
        title: "Total ISAR",
        value: 8,
        college: 5,
        university: 3,
        bgColor: theme.palette.success.main,
        icon: <CheckCircleIcon />,
        trend: "up",
        trendValue: "8%",
      },
    ],
    registrationData: {
      all: {
        labels: ["College", "University", "Total"],
        newRegistration: [8500, 1500, 10000],
        total: [9000, 1800, 10800],
      },
      today: {
        labels: ["College", "University", "Total"],
        newRegistration: [85, 15, 100],
        total: [90, 18, 108],
      },
      lastWeek: {
        labels: ["College", "University", "Total"],
        newRegistration: [600, 100, 700],
        total: [630, 120, 750],
      },
      lastMonth: {
        labels: ["College", "University", "Total"],
        newRegistration: [2500, 400, 2900],
        total: [2700, 500, 3200],
      },
    },
    recentActivities: [
      {
        id: 1,
        title: "New college registration",
        time: "10 min ago",
        type: "college",
        unread: true,
      },
      {
        id: 2,
        title: "University approval completed",
        time: "25 min ago",
        type: "university",
        unread: false,
      },
      {
        id: 3,
        title: "IRBA submission received",
        time: "1 hour ago",
        type: "college",
        unread: true,
      },
      {
        id: 4,
        title: "New university registration",
        time: "2 hours ago",
        type: "university",
        unread: false,
      },
    ],
  };

  const COLORS = [
    theme.palette.primary.main,
    theme.palette.secondary.main,
    theme.palette.info.main,
  ];

  const renderBarChart = (data) => {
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
    const data = [
      { name: "College", value: 8500 },
      { name: "University", value: 1500 },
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
            fill="#8884d8"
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
                  fill={theme.palette.text.primary}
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
  const handleTabChange = (event, newValue) => setActiveTab(newValue);

  return (
    <Box
      sx={{
        p: isSmallScreen ? 2 : 4, // Increased padding
        width: "100%", // Changed from maxWidth to width
        overflowX: "hidden",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header Section */}
      {/* <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: isSmallScreen ? 2 : 3,
          maxWidth: 1800, // Increased maxWidth
          mx: "auto", // Center the content
          width: "100%", // Full width
          px: isSmallScreen ? 2 : 4, // Added horizontal padding
        }}
      >
        <Typography
          variant={isSmallScreen ? "h5" : "h4"}
          component="h1"
          sx={{
            fontWeight: 700,
            letterSpacing: "-0.5px",
            color: theme.palette.text.primary,
          }}
        >
          Admin Dashboard
        </Typography>
      </Box> */}

      {/* Main Content Area */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          maxWidth: 1800, // Increased maxWidth
          mx: "auto", // Center the content
          width: "100%", // Full width
          px: isSmallScreen ? 2 : 4, // Added horizontal padding
        }}
      >
        {/* Top Row - Stats Cards */}
        <Grid
          container
          spacing={isSmallScreen ? 2 : 3}
          sx={{
            mb: isSmallScreen ? 2 : 3,
            width: "100%", // Ensure full width
          }}
        >
          {dashboardData.cards.map((card, index) => (
            <Grid
              item
              xs={12}
              sm={6}
              key={index}
              sx={{
                display: "flex",
                flexDirection: "column",
                minWidth: isSmallScreen ? "100%" : "48%", // Increased width control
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
                  background: `linear-gradient(135deg, ${card.bgColor} 0%, ${theme.palette.background.paper} 100%)`,
                  position: "relative",
                  overflow: "hidden",
                  "&:before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "4px",
                    backgroundColor: card.bgColor,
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
                          color: theme.palette.getContrastText(card.bgColor),
                        }}
                      >
                        {card.title}
                      </Typography>
                      <Typography
                        variant={isSmallScreen ? "h4" : "h3"}
                        component="div"
                        sx={{
                          fontWeight: 700,
                          color: theme.palette.getContrastText(card.bgColor),
                          lineHeight: 1.2,
                        }}
                      >
                        {card.value}
                      </Typography>
                    </Box>
                    <Avatar
                      sx={{
                        bgcolor: theme.palette.background.paper,
                        color: card.bgColor,
                        width: isSmallScreen ? 40 : 44,
                        height: isSmallScreen ? 40 : 44,
                        boxShadow: theme.shadows[1],
                      }}
                    >
                      {React.cloneElement(card.icon, {
                        fontSize: isSmallScreen ? "medium" : "large",
                      })}
                    </Avatar>
                  </Box>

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
                          color: theme.palette.getContrastText(card.bgColor),
                          opacity: 0.9,
                        }}
                      >
                        College
                      </Typography>
                      <Typography
                        variant="body2"
                        fontWeight="bold"
                        sx={{
                          fontSize: isSmallScreen ? "0.875rem" : "1rem",
                          color: theme.palette.getContrastText(card.bgColor),
                        }}
                      >
                        {card.college}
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
                          color: theme.palette.getContrastText(card.bgColor),
                          opacity: 0.9,
                        }}
                      >
                        University
                      </Typography>
                      <Typography
                        variant="body2"
                        fontWeight="bold"
                        sx={{
                          fontSize: isSmallScreen ? "0.875rem" : "1rem",
                          color: theme.palette.getContrastText(card.bgColor),
                        }}
                      >
                        {card.university}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Chip
                      label={
                        card.trend === "up"
                          ? `+${card.trendValue}`
                          : `-${card.trendValue}`
                      }
                      color={card.trend === "up" ? "success" : "error"}
                      size="small"
                      icon={
                        card.trend === "up" ? (
                          <ArrowUpwardIcon fontSize="small" />
                        ) : (
                          <ArrowDownwardIcon fontSize="small" />
                        )
                      }
                      sx={{
                        mr: 1,
                        fontSize: isSmallScreen ? "0.625rem" : "0.75rem",
                        backgroundColor: theme.palette.background.paper,
                      }}
                    />
                    <LinearProgress
                      variant="determinate"
                      value={(card.college / card.value) * 100}
                      sx={{
                        flexGrow: 1,
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: "rgba(255,255,255,0.2)",
                        "& .MuiLinearProgress-bar": {
                          backgroundColor: theme.palette.getContrastText(
                            card.bgColor
                          ),
                        },
                      }}
                    />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Bottom Row - Three Cards */}
        <Grid
          container
          spacing={isSmallScreen ? 2 : 3}
          sx={{
            flex: 1,
            width: "100%", // Ensure full width
          }}
        >
          {/* Registration Overview */}
          <Grid
            item
            xs={12}
            md={4}
            sx={{
              display: "flex",
              flexDirection: "column",
              minWidth: isSmallScreen ? "100%" : "32%", // Increased width control
            }}
          >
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
                    Registration Overview
                  </Typography>
                  {/* <Chip
                    label="Live Data"
                    color="primary"
                    size={isSmallScreen ? "small" : "medium"}
                    icon={
                      <EventIcon
                        fontSize={isSmallScreen ? "small" : "medium"}
                      />
                    }
                    sx={{
                      backgroundColor: theme.palette.primary.light,
                      color: theme.palette.primary.contrastText,
                      fontSize: isSmallScreen ? "0.625rem" : "0.75rem",
                    }}
                  /> */}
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
                    <Tab label="All" value="all" />
                    <Tab label="Today" value="today" />
                    <Tab label="Last Week" value="lastWeek" />
                    <Tab label="Last Month" value="lastMonth" />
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
          <Grid
            item
            xs={12}
            md={4}
            sx={{
              display: "flex",
              flexDirection: "column",
              minWidth: isSmallScreen ? "100%" : "32%", // Increased width control
            }}
          >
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
                <Typography
                  variant="h6"
                  component="h2"
                  sx={{
                    fontWeight: 600,
                    fontSize: isSmallScreen ? "1rem" : "1.25rem",
                    mb: isSmallScreen ? 1 : 2,
                  }}
                >
                  Institution Distribution
                </Typography>
                {/* <Box
                  sx={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                > */}
                {renderPieChart()}
                {/* </Box> */}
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

          {/* Recent Activities */}
          <Grid
            item
            xs={12}
            md={4}
            sx={{
              display: "flex",
              flexDirection: "column",
              minWidth: isSmallScreen ? "100%" : "32%", // Increased width control
            }}
          >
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
                    Recent Activities
                  </Typography>
                  <Button
                    size="small"
                    color="primary"
                    sx={{
                      textTransform: "none",
                      fontSize: isSmallScreen ? "0.75rem" : "0.875rem",
                    }}
                  >
                    View All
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
                  {dashboardData.recentActivities.map((activity) => (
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
                              fontSize: isSmallScreen ? "0.75rem" : "0.875rem",
                              lineHeight: 1.4,
                            }}
                          >
                            {activity.title}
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
                  ))}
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
