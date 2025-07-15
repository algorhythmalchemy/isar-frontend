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
  Paper,
  Tooltip,
  Divider,
  Skeleton,
  alpha,
  IconButton,
  Menu,
  MenuItem,
  Badge,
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
  Label,
  AreaChart,
  Area,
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
  MoreVert as MoreVertIcon,
  Refresh as RefreshIcon,
  FilterList as FilterListIcon,
  ArrowDropUp as ArrowDropUpIcon,
  ArrowDropDown as ArrowDropDownIcon,
  Notifications as NotificationsIcon,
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

  const { userInfo } = useAuth();
  const reviewerId = userInfo?.subId?.toLowerCase();

  const fetchPerformanceData = async () => {
    try {
      setLoading(true);
      const response = await getReviewerPerformance(reviewerId);
      setPerformanceData(response);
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
  };

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const filteredAssignments =
    performanceData?.recentAssignments?.filter(
      (assignment) =>
        activePriority === "ALL" || assignment.priority === activePriority
    ) || [];

  const priorityCounts = {
    ALL: performanceData?.recentAssignments?.length || 0,
    HIGH:
      performanceData?.recentAssignments?.filter((a) => a.priority === "HIGH")
        .length || 0,
    MEDIUM:
      performanceData?.recentAssignments?.filter((a) => a.priority === "MEDIUM")
        .length || 0,
    LOW:
      performanceData?.recentAssignments?.filter((a) => a.priority === "LOW")
        .length || 0,
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "HIGH":
        return theme.palette.error.main;
      case "MEDIUM":
        return theme.palette.warning.main;
      case "LOW":
        return theme.palette.success.main;
      default:
        return theme.palette.text.secondary;
    }
  };

  const formatDaysPending = (days) => {
    if (days === 0) return "Today";
    if (days === 1) return "1 day ago";
    return `${days} days ago`;
  };

  const performanceTrendData = [
    { name: "Jan", value: 65 },
    { name: "Feb", value: 72 },
    { name: "Mar", value: 78 },
    { name: "Apr", value: 82 },
    { name: "May", value: 85 },
    { name: "Jun", value: 88 },
    { name: "Jul", value: performanceData?.reviewingSpeedScore || 90 },
  ];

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
        overflowX: "hidden",
        backgroundColor: theme.palette.background.default,
      }}
    >
      {/* Header Section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h4" component="h1" fontWeight="bold">
            Reviewer Dashboard
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Welcome back, {performanceData.name}
          </Typography>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Total Assigned */}
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Assigned"
            value={performanceData.totalAssigned}
            icon={<AssignmentIcon />}
            color={theme.palette.primary.main}
            description="Total IRBAs assigned"
            trend="up"
            trendValue="12%"
          />
        </Grid>

        {/* Completed */}
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Completed"
            value={performanceData.totalCompleted}
            icon={<CheckCircleIcon />}
            color={theme.palette.success.main}
            description="Reviewed IRBAs"
            secondaryValue={`${performanceData.completionRate}% completion`}
            trend="up"
            trendValue="8%"
          />
        </Grid>

        {/* Pending */}
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Pending"
            value={performanceData.totalPending}
            icon={<PendingIcon />}
            color={theme.palette.warning.main}
            description="Awaiting review"
            secondaryValue={`Current load: ${performanceData.currentLoad}`}
            trend="down"
            trendValue="5%"
          />
        </Grid>

        {/* Performance */}
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Review Speed"
            value={`${performanceData.avgReviewTimeHours}h`}
            icon={<SpeedIcon />}
            color={theme.palette.info.main}
            description="Average time"
            secondaryValue={`Score: ${performanceData.reviewingSpeedScore}`}
            trend="up"
            trendValue="15%"
          />
        </Grid>
      </Grid>

      {/* Priority Filter and Assignments Section */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card
            sx={{
              borderRadius: 4,
              boxShadow: theme.shadows[2],
              height: "100%",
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
                  <Chip
                    icon={<FilterListIcon fontSize="small" />}
                    label="Filter"
                    variant="outlined"
                    size="small"
                    sx={{ borderRadius: 2 }}
                  />
                  <Button
                    variant="text"
                    size="small"
                    sx={{
                      textTransform: "none",
                      color: theme.palette.text.secondary,
                    }}
                  >
                    View All
                  </Button>
                </Box>
              </Box>

              {/* Priority Filter Chips */}
              <Box sx={{ mb: 3, display: "flex", gap: 1, flexWrap: "wrap" }}>
                {["ALL", "HIGH", "MEDIUM", "LOW"].map((priority) => (
                  <Chip
                    key={priority}
                    label={`${priority} (${priorityCounts[priority]})`}
                    onClick={() => handlePriorityFilter(priority)}
                    variant={
                      activePriority === priority ? "filled" : "outlined"
                    }
                    color={
                      priority === "HIGH"
                        ? "error"
                        : priority === "MEDIUM"
                        ? "warning"
                        : "success"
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
                    <Typography variant="subtitle2">Institute</Typography>
                    <Typography variant="subtitle2">Status</Typography>
                    <Typography
                      variant="subtitle2"
                      sx={{ display: { xs: "none", sm: "block" } }}
                    >
                      Priority
                    </Typography>
                    <Typography variant="subtitle2">Days Pending</Typography>
                  </Box>

                  {filteredAssignments.map((assignment) => (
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
                      <Tooltip title={assignment.instituteId}>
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
                          {assignment.instituteId.substring(0, 8)}...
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

        {/* Performance Summary */}
        <Grid item xs={12} md={4}>
          <Card
            sx={{
              borderRadius: 4,
              boxShadow: theme.shadows[2],
              height: "100%",
            }}
          >
            <CardContent>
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
                  trend="up"
                  trendValue="15%"
                />
                <PerformanceMetric
                  label="Accuracy Score"
                  value={`${performanceData.reviewingSpeedScore}/100`}
                  trend="up"
                  trendValue="8%"
                />
                <PerformanceMetric
                  label="Pending Reviews"
                  value={performanceData.totalPending}
                  trend="down"
                  trendValue="5%"
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts Section */}
      <Grid container spacing={3} sx={{ mt: 1 }}>
        {/* Completion Rate */}
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              borderRadius: 4,
              boxShadow: theme.shadows[2],
            }}
          >
            <CardContent>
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

        {/* Performance Trend */}
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              borderRadius: 4,
              boxShadow: theme.shadows[2],
            }}
          >
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Performance Trend
              </Typography>
              <Box sx={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={performanceTrendData}
                    margin={{
                      top: 10,
                      right: 30,
                      left: 0,
                      bottom: 0,
                    }}
                  >
                    <defs>
                      <linearGradient
                        id="colorValue"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor={theme.palette.primary.main}
                          stopOpacity={0.8}
                        />
                        <stop
                          offset="95%"
                          stopColor={theme.palette.primary.main}
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <RechartsTooltip />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke={theme.palette.primary.main}
                      fillOpacity={1}
                      fill="url(#colorValue)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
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
