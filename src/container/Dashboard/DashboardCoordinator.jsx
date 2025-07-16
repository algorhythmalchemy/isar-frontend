import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  Chip,
  useTheme,
  Avatar,
  useMediaQuery,
  Button,
  CircularProgress,
  Tooltip,
  alpha,
} from "@mui/material";
import {
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadialBarChart,
  RadialBar,
} from "recharts";
import {
  CheckCircle as CheckCircleIcon,
  Pending as PendingIcon,
  Assignment as AssignmentIcon,
  Speed as SpeedIcon,
  PriorityHigh as PriorityIcon,
  HourglassEmpty as HourglassIcon,
  Refresh as RefreshIcon,
  ArrowDropUp as ArrowDropUpIcon,
  ArrowDropDown as ArrowDropDownIcon,
} from "@mui/icons-material";
import { getReviewerPerformance } from "@/lib/axiosApiServices";
import { useAuth } from "@/context/AuthContext";

const CoordinatorDashboard = () => {
  const [performanceData, setPerformanceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));
  const [activePriority, setActivePriority] = useState("ALL");
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const [viewAllAssignments, setViewAllAssignments] = useState(false);
  const { userInfo } = useAuth();
  const reviewerId = userInfo?.subId?.toLowerCase();

  const transformPriorityLabels = (data) => {
    if (!data?.recentAssignments) return data;

    return {
      ...data,
      recentAssignments: data.recentAssignments.map((assignment) => ({
        ...assignment,
        priority: mapOldPriorityToNew(assignment.priority),
      })),
    };
  };

  const mapOldPriorityToNew = (priority) => {
    const priorityMap = {
      HIGH: "ASSIGNED",
      MEDIUM: "COMPLETE",
      LOW: "PENDING",
      ASSIGNED: "ASSIGNED",
      COMPLETE: "COMPLETE",
      PENDING: "PENDING",
    };
    return priorityMap[priority] || priority;
  };

  const fetchPerformanceData = async () => {
    try {
      setLoading(true);
      const response = await getReviewerPerformance(reviewerId);
      const transformedData = transformPriorityLabels(response);
      setPerformanceData(transformedData);
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to load performance data");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchPerformanceData();
  }, [reviewerId]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchPerformanceData();
  };

  const handlePriorityFilter = (priority) => {
    setActivePriority(priority);
    setViewAllAssignments(false);
  };

  const filteredAssignments =
    performanceData?.recentAssignments?.filter(
      (assignment) =>
        activePriority === "ALL" || assignment.priority === activePriority
    ) || [];

  const priorityCounts = performanceData?.recentAssignments?.reduce(
    (counts, assignment) => {
      counts.ALL++;
      counts[assignment.priority]++;
      return counts;
    },
    { ALL: 0, ASSIGNED: 0, COMPLETE: 0, PENDING: 0 }
  ) || { ALL: 0, ASSIGNED: 0, COMPLETE: 0, PENDING: 0 };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "ASSIGNED":
        return theme.palette.error.main;
      case "COMPLETE":
        return theme.palette.success.main;
      case "PENDING":
        return theme.palette.warning.main;
      default:
        return theme.palette.text.secondary;
    }
  };

  const formatDaysPending = (days) => {
    if (days === 0) return "Today";
    if (days === 1) return "1 day ago";
    return `${days} days ago`;
  };

  if (loading && !refreshing) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <CircularProgress size={60} thickness={4} />
        <Typography variant="h6" color="text.secondary">
          Loading Dashboard...
        </Typography>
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
          gap: 3,
          p: 3,
          textAlign: "center",
        }}
      >
        <Box
          sx={{
            width: 100,
            height: 100,
            borderRadius: "50%",
            bgcolor: alpha(theme.palette.error.main, 0.1),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <PriorityIcon
            sx={{ fontSize: 48, color: theme.palette.error.main }}
          />
        </Box>
        <Typography variant="h5" color="error">
          Error Loading Data
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          {error}
        </Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={handleRefresh}
          startIcon={<RefreshIcon />}
          sx={{ borderRadius: 5, px: 4, py: 1 }}
        >
          Retry
        </Button>
      </Box>
    );
  }

  if (!performanceData) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Box
          sx={{
            width: 100,
            height: 100,
            borderRadius: "50%",
            bgcolor: alpha(theme.palette.warning.main, 0.1),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <PendingIcon
            sx={{ fontSize: 48, color: theme.palette.warning.main }}
          />
        </Box>
        <Typography variant="h5">No Data Available</Typography>
        <Typography color="text.secondary">
          There's no performance data to display
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        p: isSmallScreen ? 2 : 3,
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        gap: 3,
        backgroundColor: theme.palette.background.default,
      }}
    >
      {/* Header Section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Box>
          <Typography variant="subtitle1" color="text.secondary">
            Welcome back, <b>{performanceData.name.toUpperCase()} ! </b>
          </Typography>
        </Box>
      </Box>

      {/* First Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Total Assigned */}
        <Grid
          item
          xs={12}
          sm={6}
          md={3}
          sx={{
            display: "flex",
            flexDirection: "column",
            minWidth: isSmallScreen ? "100%" : "20%",
          }}
        >
          <StatCard
            title="Total Assigned"
            value={performanceData.totalAssigned}
            icon={<AssignmentIcon />}
            color={theme.palette.primary.main}
            description="Total IRBAs assigned"
          />
        </Grid>

        {/* Completed */}
        <Grid
          item
          xs={12}
          sm={6}
          md={3}
          sx={{
            display: "flex",
            flexDirection: "column",
            minWidth: isSmallScreen ? "100%" : "20%",
          }}
        >
          <StatCard
            title="Completed"
            value={performanceData.totalCompleted}
            icon={<CheckCircleIcon />}
            color={theme.palette.success.main}
            description="Reviewed IRBAs"
            secondaryValue={`${performanceData.completionRate}% completion`}
          />
        </Grid>

        {/* Pending */}
        <Grid
          item
          xs={12}
          sm={6}
          md={3}
          sx={{
            display: "flex",
            flexDirection: "column",
            minWidth: isSmallScreen ? "100%" : "20%",
          }}
        >
          <StatCard
            title="Pending"
            value={performanceData.totalPending}
            icon={<PendingIcon />}
            color={theme.palette.warning.main}
            description="Awaiting review"
            secondaryValue={`Current load: ${performanceData.currentLoad}`}
          />
        </Grid>

        {/* Performance */}
        <Grid
          item
          xs={12}
          sm={6}
          md={3}
          sx={{
            display: "flex",
            flexDirection: "column",
            minWidth: isSmallScreen ? "100%" : "20%",
          }}
        >
          <StatCard
            title="Review Speed"
            value={`${performanceData.avgReviewTimeHours}h`}
            icon={<SpeedIcon />}
            color={theme.palette.info.main}
            description="Average time"
            secondaryValue={`Score: ${performanceData.reviewingSpeedScore}`}
          />
        </Grid>
      </Grid>

      {/* Second Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Performance Summary */}
        <Grid
          item
          xs={12}
          md={3}
          sx={{
            display: "flex",
            flexDirection: "column",
            minWidth: isSmallScreen ? "100%" : "15%",
          }}
        >
          <Card
            sx={{
              borderRadius: 4,
              boxShadow: theme.shadows[2],
              height: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Performance Summary
              </Typography>

              {/* Radial Progress */}
              <Box sx={{ height: 200, mt: 2 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart
                    innerRadius="70%"
                    outerRadius="100%"
                    data={[
                      {
                        name: "Completion",
                        value: performanceData.completionRate,
                        fill: theme.palette.primary.main,
                      },
                    ]}
                    startAngle={90}
                    endAngle={-270}
                  >
                    <RadialBar background dataKey="value" cornerRadius={10} />
                    <text
                      x="50%"
                      y="50%"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      style={{
                        fontSize: "24px",
                        fontWeight: "bold",
                        fill: theme.palette.text.primary,
                      }}
                    >
                      {performanceData.completionRate}%
                    </text>
                    <text
                      x="50%"
                      y="60%"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      style={{
                        fontSize: "12px",
                        fill: theme.palette.text.secondary,
                      }}
                    >
                      Completion Rate
                    </text>
                  </RadialBarChart>
                </ResponsiveContainer>
              </Box>

              {/* Performance Metrics */}
              <Box sx={{ mt: 3 }}>
                <PerformanceMetric
                  label="Review Speed"
                  value={`${performanceData.avgReviewTimeHours}h`}
                />
                <PerformanceMetric
                  label="Accuracy Score"
                  value={`${performanceData.reviewingSpeedScore}/100`}
                />
                <PerformanceMetric
                  label="Pending Reviews"
                  value={performanceData.totalPending}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Completion Progress */}
        <Grid
          item
          xs={12}
          md={3}
          sx={{
            display: "flex",
            flexDirection: "column",
            minWidth: isSmallScreen ? "100%" : "15%",
          }}
        >
          <Card
            sx={{
              borderRadius: 4,
              boxShadow: theme.shadows[2],
              height: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Completion Progress
              </Typography>
              <Box sx={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        {
                          name: "Completed",
                          value: performanceData.totalCompleted,
                          color: theme.palette.success.main,
                        },
                        {
                          name: "Pending",
                          value: performanceData.totalPending,
                          color: theme.palette.warning.main,
                        },
                      ]}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      innerRadius={60}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) =>
                        `${name}: ${(percent * 100).toFixed(0)}%`
                      }
                    >
                      {[
                        theme.palette.success.main,
                        theme.palette.warning.main,
                      ].map((color, index) => (
                        <Cell key={`cell-${index}`} fill={color} />
                      ))}
                    </Pie>
                    <RechartsTooltip
                      formatter={(value, name) => [value, name]}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Assignments */}
        <Grid
          item
          xs={12}
          md={6}
          sx={{
            display: "flex",
            flexDirection: "column",
            minWidth: isSmallScreen ? "100%" : "60%",
          }}
        >
          <Card
            sx={{
              borderRadius: 4,
              boxShadow: theme.shadows[2],
            }}
          >
            <CardContent>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 3,
                }}
              >
                <Typography variant="h6" fontWeight="bold">
                  Recent Assignments
                </Typography>
                <Box sx={{ display: "flex", gap: 1 }}>
                  <Button
                    variant="text"
                    size="small"
                    onClick={() => setViewAllAssignments(!viewAllAssignments)}
                    sx={{
                      textTransform: "none",
                      color: theme.palette.text.secondary,
                    }}
                  >
                    {viewAllAssignments ? "View Less" : "View All"}
                  </Button>
                </Box>
              </Box>

              <Box sx={{ mb: 3, display: "flex", gap: 1, flexWrap: "wrap" }}>
                {["ALL", "ASSIGNED", "COMPLETE", "PENDING"].map((priority) => (
                  <Chip
                    key={priority}
                    label={`${priority} (${priorityCounts[priority]})`}
                    onClick={() => handlePriorityFilter(priority)}
                    variant={
                      activePriority === priority ? "filled" : "outlined"
                    }
                    color={
                      priority === "ASSIGNED"
                        ? "error"
                        : priority === "COMPLETE"
                        ? "success"
                        : "warning"
                    }
                    sx={{
                      fontWeight:
                        activePriority === priority ? "bold" : "normal",
                      cursor: "pointer",
                      borderRadius: 2,
                      px: 1,
                    }}
                  />
                ))}
              </Box>

              {/* Assignments Table */}
              {filteredAssignments.length > 0 ? (
                <Box
                  sx={{
                    overflow: "auto",
                    borderRadius: 3,
                    border: `1px solid ${theme.palette.divider}`,
                    backgroundColor: theme.palette.background.paper,
                  }}
                >
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr",
                      p: 2,
                      backgroundColor: alpha(theme.palette.primary.main, 0.05),
                      borderBottom: `1px solid ${theme.palette.divider}`,
                      fontWeight: "bold",
                      minWidth: 700,
                    }}
                  >
                    <Typography variant="subtitle2">Assignment ID</Typography>
                    <Typography variant="subtitle2">Institute Name</Typography>
                    <Typography variant="subtitle2">Status</Typography>
                    <Typography
                      variant="subtitle2"
                      sx={{ display: { xs: "none", sm: "block" } }}
                    >
                      Priority
                    </Typography>
                    <Typography variant="subtitle2">Days Pending</Typography>
                  </Box>

                  {filteredAssignments
                    .slice(
                      0,
                      viewAllAssignments ? filteredAssignments.length : 5
                    )
                    .map((assignment) => (
                      <Box
                        key={assignment.assignmentId}
                        sx={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr",
                          p: 2,
                          borderBottom: `1px solid ${theme.palette.divider}`,
                          "&:last-child": { borderBottom: "none" },
                          "&:hover": {
                            backgroundColor: alpha(
                              theme.palette.primary.main,
                              0.03
                            ),
                          },
                          minWidth: 700,
                        }}
                      >
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 500,
                            display: "flex",
                            alignItems: "center",
                          }}
                        >
                          {assignment.assignmentId}
                        </Typography>
                        <Tooltip title={assignment.instituteName}>
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 500,
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              display: "flex",
                              alignItems: "center",
                            }}
                          >
                            {assignment.instituteName}
                          </Typography>
                        </Tooltip>
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          <Chip
                            label={assignment.status}
                            size="small"
                            color={
                              assignment.status === "COMPLETED"
                                ? "success"
                                : "info"
                            }
                            sx={{
                              borderRadius: 1,
                              fontWeight: "bold",
                              textTransform: "uppercase",
                            }}
                          />
                        </Box>
                        <Box
                          sx={{
                            display: { xs: "none", sm: "flex" },
                            alignItems: "center",
                            gap: 1,
                          }}
                        >
                          <PriorityIcon
                            sx={{
                              color: getPriorityColor(assignment.priority),
                            }}
                          />
                          <Typography variant="body2" fontWeight={500}>
                            {assignment.priority}
                          </Typography>
                        </Box>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1 }}
                        >
                          <HourglassIcon
                            fontSize="small"
                            color="action"
                            sx={{ opacity: 0.7 }}
                          />
                          <Typography variant="body2" fontWeight={500}>
                            {formatDaysPending(assignment.daysPending)}
                          </Typography>
                        </Box>
                      </Box>
                    ))}

                  {filteredAssignments.length > 5 && !viewAllAssignments && (
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        p: 2,
                        backgroundColor: alpha(theme.palette.action.hover, 0.3),
                        borderBottom: `1px dashed ${theme.palette.divider}`,
                      }}
                    >
                      <Typography variant="body2" color="text.secondary">
                        Showing 5 of {filteredAssignments.length} assignments
                      </Typography>
                    </Box>
                  )}
                </Box>
              ) : (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: 200,
                    backgroundColor: alpha(theme.palette.action.hover, 0.3),
                    borderRadius: 3,
                    border: `1px dashed ${theme.palette.divider}`,
                  }}
                >
                  <Typography color="text.secondary">
                    No assignments found for this priority
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

const StatCard = ({
  title,
  value,
  icon,
  color,
  description,
  secondaryValue,
  trend,
  trendValue,
}) => {
  const theme = useTheme();

  return (
    <Card
      sx={{
        height: "100%",
        borderRadius: 3,
        boxShadow: theme.shadows[1],
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: theme.shadows[4],
        },
        position: "relative",
        overflow: "hidden",
        "&:before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          backgroundColor: color,
        },
      }}
    >
      <CardContent>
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
              variant="subtitle2"
              color="text.secondary"
              gutterBottom
              sx={{ fontWeight: 600 }}
            >
              {title}
            </Typography>
            <Typography variant="h4" component="div" sx={{ fontWeight: 700 }}>
              {value}
            </Typography>
            {secondaryValue && (
              <Typography variant="caption" color="text.secondary">
                {secondaryValue}
              </Typography>
            )}
          </Box>
          <Avatar
            sx={{
              bgcolor: alpha(color, 0.1),
              color: color,
              width: 48,
              height: 48,
            }}
          >
            {icon}
          </Avatar>
        </Box>

        {trend && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              mt: 1,
            }}
          >
            {trend === "up" ? (
              <ArrowDropUpIcon sx={{ color: theme.palette.success.main }} />
            ) : (
              <ArrowDropDownIcon sx={{ color: theme.palette.error.main }} />
            )}
            <Typography
              variant="caption"
              sx={{
                color:
                  trend === "up"
                    ? theme.palette.success.main
                    : theme.palette.error.main,
                fontWeight: "bold",
              }}
            >
              {trendValue} {trend === "up" ? "increase" : "decrease"}
            </Typography>
          </Box>
        )}

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1, fontSize: "0.75rem" }}
        >
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
};

const PerformanceMetric = ({ label, value, trend, trendValue }) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        py: 1.5,
        borderBottom: `1px solid ${theme.palette.divider}`,
        "&:last-child": {
          borderBottom: "none",
        },
      }}
    >
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Typography variant="body2" fontWeight="bold">
          {value}
        </Typography>
        {trend === "up" ? (
          <ArrowDropUpIcon sx={{ color: theme.palette.success.main }} />
        ) : (
          <ArrowDropDownIcon sx={{ color: theme.palette.error.main }} />
        )}
        <Typography
          variant="caption"
          sx={{
            color:
              trend === "up"
                ? theme.palette.success.main
                : theme.palette.error.main,
          }}
        >
          {trendValue}
        </Typography>
      </Box>
    </Box>
  );
};

export default CoordinatorDashboard;
