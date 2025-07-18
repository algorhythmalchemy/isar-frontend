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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TableSortLabel,
  TablePagination,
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
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const isMediumScreen = useMediaQuery(theme.breakpoints.between("sm", "md"));
  const [activePriority, setActivePriority] = useState("ALL");
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const { userInfo } = useAuth();
  const reviewerId = userInfo?.subId?.toLowerCase();

  // Sorting and pagination state
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("assignmentId");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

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
      MEDIUM: "PENDING",
      LOW: "COMPLETE",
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
    setPage(0); // Reset to first page when filter changes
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

  // Sorting functions
  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const getComparator = (order, orderBy) => {
    return order === "desc"
      ? (a, b) => descendingComparator(a, b, orderBy)
      : (a, b) => -descendingComparator(a, b, orderBy);
  };

  const descendingComparator = (a, b, orderBy) => {
    if (b[orderBy] < a[orderBy]) {
      return -1;
    }
    if (b[orderBy] > a[orderBy]) {
      return 1;
    }
    return 0;
  };

  const sortedAssignments = filteredAssignments
    .slice()
    .sort(getComparator(order, orderBy));

  const displayedAssignments = sortedAssignments.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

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
        p: isSmallScreen ? 2 : isMediumScreen ? 3 : 4,
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        gap: isSmallScreen ? 2 : 3,
        backgroundColor: theme.palette.background.default,
      }}
    >
      {/* Header Section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: isSmallScreen ? 1 : 2,
        }}
      >
        <Box>
          <Typography variant="subtitle1" color="text.secondary">
            Welcome back, <b>{performanceData.name.toUpperCase()} ! </b>
          </Typography>
        </Box>
      </Box>

      {/* First Cards - Stats */}
      <Grid
        container
        spacing={isSmallScreen ? 1 : 2}
        sx={{
          mb: isSmallScreen ? 2 : 3,
          flexGrow: 1,
          display: "flex",
          flexWrap: "wrap",
        }}
      >
        {/* Total Assigned */}
        <Grid
          container
          spacing={isSmallScreen ? 1 : 2}
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            gap: isSmallScreen ? 2 : 3,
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
          container
          spacing={isSmallScreen ? 1 : 2}
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            gap: isSmallScreen ? 2 : 3,
          }}
        >
          <StatCard
            title="Completed"
            value={performanceData.totalCompleted}
            icon={<CheckCircleIcon />}
            color={theme.palette.success.main}
            description="Reviewed IRBAs"
            secondaryValue={`${performanceData.completionRate.toFixed(
              2
            )}% completion`}
          />
        </Grid>

        {/* Pending */}
        <Grid
          container
          spacing={isSmallScreen ? 1 : 2}
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            gap: isSmallScreen ? 2 : 3,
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
          container
          spacing={isSmallScreen ? 1 : 2}
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            gap: isSmallScreen ? 2 : 3,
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

      {/* Second Row - Charts and Assignments */}
      <Grid
        container
        spacing={isSmallScreen ? 1 : 2}
        sx={{
          mb: isSmallScreen ? 2 : 3,
          flexGrow: 1,
          display: "flex",
          flexWrap: "wrap",
        }}
      >
        {/* Performance Summary */}
        <Grid
          container
          spacing={isSmallScreen ? 1 : 2}
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            gap: isSmallScreen ? 2 : 3,
          }}
        >
          <Card
            sx={{
              borderRadius: 2,
              boxShadow: theme.shadows[1],
              height: "100%",
              minHeight: 400,
              display: "flex",
              flexDirection: "column",
              background: `linear-gradient(135deg, ${alpha(
                theme.palette.primary.main,
                0.03
              )} 0%, ${alpha(theme.palette.primary.main, 0.01)} 100%)`,
              border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
              "&:hover": {
                boxShadow: theme.shadows[3],
              },
            }}
          >
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Performance Summary
              </Typography>

              {/* Radial Progress */}
              <Box sx={{ height: 200, mt: 1 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart
                    innerRadius="70%"
                    outerRadius="100%"
                    data={[
                      {
                        name: "Completion",
                        value: performanceData.completionRate.toFixed(2),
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
                      {performanceData.completionRate.toFixed(2)}%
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
              <Box sx={{ mt: 2 }}>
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
          container
          spacing={isSmallScreen ? 1 : 2}
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            gap: isSmallScreen ? 2 : 3,
          }}
        >
          <Card
            sx={{
              borderRadius: 2,
              boxShadow: theme.shadows[1],
              height: "100%",
              display: "flex",
              flexDirection: "column",
              background: `linear-gradient(135deg, ${alpha(
                theme.palette.secondary.main,
                0.03
              )} 0%, ${alpha(theme.palette.secondary.main, 0.01)} 100%)`,
              border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
              "&:hover": {
                boxShadow: theme.shadows[3],
              },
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
      </Grid>

      {/* Recent Assignments Table */}
      <Grid item xs={12}>
        <TableContainer
          component={Paper}
          sx={{
            borderRadius: 2,
            boxShadow: theme.shadows[1],
            background: `linear-gradient(135deg, ${alpha(
              theme.palette.background.paper,
              0.9
            )} 0%, ${alpha(theme.palette.background.paper, 0.95)} 100%)`,
            border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
          }}
        >
          {/* Combined Title and Filter Row */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              p: 2,
              flexDirection: isSmallScreen ? "column" : "row",
              gap: isSmallScreen ? 2 : 0,
              borderBottom: `1px solid ${theme.palette.divider}`,
              background: `linear-gradient(135deg, ${alpha(
                theme.palette.primary.main,
                0.03
              )} 0%, ${alpha(theme.palette.primary.main, 0.01)} 100%)`,
            }}
          >
            <Typography variant="h6" fontWeight="bold">
              Recent Assignments
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                flexWrap: "wrap",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  flexWrap: "wrap",
                  mr: isSmallScreen ? 0 : 2,
                }}
              >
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
                      borderRadius: 1,
                      px: 1,
                      fontSize: isSmallScreen ? "0.75rem" : "0.875rem",
                    }}
                  />
                ))}
              </Box>
            </Box>
          </Box>

          {/* Table Content */}
          {filteredAssignments.length > 0 ? (
            <>
              <Table sx={{ minWidth: 650 }} aria-label="assignments table">
                <TableHead>
                  <TableRow
                    sx={{
                      background: `linear-gradient(135deg, ${alpha(
                        theme.palette.primary.main,
                        0.05
                      )} 0%, ${alpha(theme.palette.primary.main, 0.03)} 100%)`,
                    }}
                  >
                    <TableCell
                      sx={{ fontWeight: "bold" }}
                      sortDirection={orderBy === "assignmentId" ? order : false}
                    >
                      <TableSortLabel
                        active={orderBy === "assignmentId"}
                        direction={orderBy === "assignmentId" ? order : "asc"}
                        onClick={() => handleRequestSort("assignmentId")}
                      >
                        ID
                      </TableSortLabel>
                    </TableCell>
                    <TableCell
                      sx={{ fontWeight: "bold" }}
                      sortDirection={
                        orderBy === "instituteName" ? order : false
                      }
                    >
                      <TableSortLabel
                        active={orderBy === "instituteName"}
                        direction={orderBy === "instituteName" ? order : "asc"}
                        onClick={() => handleRequestSort("instituteName")}
                      >
                        Institute
                      </TableSortLabel>
                    </TableCell>
                    <TableCell
                      sx={{ fontWeight: "bold" }}
                      sortDirection={orderBy === "status" ? order : false}
                    >
                      <TableSortLabel
                        active={orderBy === "status"}
                        direction={orderBy === "status" ? order : "asc"}
                        onClick={() => handleRequestSort("status")}
                      >
                        Status
                      </TableSortLabel>
                    </TableCell>
                    {!isSmallScreen && (
                      <>
                        <TableCell
                          sx={{ fontWeight: "bold" }}
                          sortDirection={orderBy === "priority" ? order : false}
                        >
                          <TableSortLabel
                            active={orderBy === "priority"}
                            direction={orderBy === "priority" ? order : "asc"}
                            onClick={() => handleRequestSort("priority")}
                          >
                            Priority
                          </TableSortLabel>
                        </TableCell>
                        <TableCell
                          sx={{ fontWeight: "bold" }}
                          sortDirection={
                            orderBy === "daysPending" ? order : false
                          }
                        >
                          <TableSortLabel
                            active={orderBy === "daysPending"}
                            direction={
                              orderBy === "daysPending" ? order : "asc"
                            }
                            onClick={() => handleRequestSort("daysPending")}
                          >
                            Days Pending
                          </TableSortLabel>
                        </TableCell>
                      </>
                    )}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {displayedAssignments.map((assignment) => (
                    <TableRow
                      key={assignment.assignmentId}
                      hover
                      sx={{
                        "&:last-child td, &:last-child th": { border: 0 },
                        "&:hover": {
                          background: `linear-gradient(135deg, ${alpha(
                            theme.palette.primary.main,
                            0.03
                          )} 0%, ${alpha(
                            theme.palette.primary.main,
                            0.01
                          )} 100%)`,
                        },
                      }}
                    >
                      <TableCell component="th" scope="row">
                        <Typography variant="body2" fontWeight={500}>
                          {assignment.assignmentId}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Tooltip title={assignment.instituteName}>
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 500,
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              maxWidth: 150,
                            }}
                          >
                            {assignment.instituteName}
                          </Typography>
                        </Tooltip>
                      </TableCell>
                      <TableCell>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                          }}
                        >
                          {assignment.status === "COMPLETED" ? (
                            <CheckCircleIcon color="success" fontSize="small" />
                          ) : (
                            <PendingIcon color="info" fontSize="small" />
                          )}
                          <Typography variant="body2" fontWeight={500}>
                            {assignment.status}
                          </Typography>
                        </Box>
                      </TableCell>
                      {!isSmallScreen && (
                        <>
                          <TableCell>
                            <Box
                              sx={{
                                display: "flex",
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
                          </TableCell>
                          <TableCell>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                              }}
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
                          </TableCell>
                        </>
                      )}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <TablePagination
                rowsPerPageOptions={[5, 10, 25]}
                component="div"
                count={filteredAssignments.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                sx={{
                  borderTop: `1px dashed ${theme.palette.divider}`,
                  background: `linear-gradient(135deg, ${alpha(
                    theme.palette.action.hover,
                    0.3
                  )} 0%, ${alpha(theme.palette.action.hover, 0.2)} 100%)`,
                }}
              />
            </>
          ) : (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: 200,
                background: `linear-gradient(135deg, ${alpha(
                  theme.palette.action.hover,
                  0.3
                )} 0%, ${alpha(theme.palette.action.hover, 0.2)} 100%)`,
              }}
            >
              <Typography color="text.secondary">
                No assignments found for this priority
              </Typography>
            </Box>
          )}
        </TableContainer>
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
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  // Define gradient colors based on the card's main color
  const getGradient = (color) => {
    switch (color) {
      case theme.palette.primary.main:
        return `linear-gradient(135deg, ${alpha(color, 0.2)} 0%, ${alpha(
          color,
          0.05
        )} 100%)`;
      case theme.palette.success.main:
        return `linear-gradient(135deg, ${alpha(color, 0.15)} 0%, ${alpha(
          color,
          0.03
        )} 100%)`;
      case theme.palette.warning.main:
        return `linear-gradient(135deg, ${alpha(color, 0.15)} 0%, ${alpha(
          color,
          0.03
        )} 100%)`;
      case theme.palette.error.main:
        return `linear-gradient(135deg, ${alpha(color, 0.15)} 0%, ${alpha(
          color,
          0.03
        )} 100%)`;
      case theme.palette.info.main:
        return `linear-gradient(135deg, ${alpha(color, 0.15)} 0%, ${alpha(
          color,
          0.03
        )} 100%)`;
      default:
        return `linear-gradient(135deg, ${alpha(
          theme.palette.primary.main,
          0.1
        )} 0%, ${alpha(theme.palette.primary.main, 0.03)} 100%)`;
    }
  };

  return (
    <Card
      sx={{
        height: "100%",
        borderRadius: 2,
        boxShadow: theme.shadows[1],
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: theme.shadows[4],
        },
        position: "relative",
        overflow: "hidden",
        background: getGradient(color),
        border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
        "&:before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          backgroundColor: color,
        },
        "&:after": {
          content: '""',
          position: "absolute",
          top: -50,
          right: -50,
          width: 100,
          height: 100,
          borderRadius: "50%",
          background: alpha(color, 0.1),
          filter: "blur(10px)",
          zIndex: 0,
        },
      }}
    >
      <CardContent
        sx={{ p: isSmallScreen ? 1.5 : 2, position: "relative", zIndex: 1 }}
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
              variant="subtitle2"
              color="text.secondary"
              gutterBottom
              sx={{
                fontWeight: 600,
                fontSize: isSmallScreen ? "0.75rem" : "0.875rem",
              }}
            >
              {title}
            </Typography>
            <Typography
              variant="h4"
              component="div"
              sx={{
                fontWeight: 700,
                fontSize: isSmallScreen ? "1.5rem" : "2rem",
              }}
            >
              {value}
            </Typography>
            {secondaryValue && (
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontSize: isSmallScreen ? "0.65rem" : "0.75rem" }}
              >
                {secondaryValue}
              </Typography>
            )}
          </Box>
          <Avatar
            sx={{
              bgcolor: alpha(color, 0.1),
              color: color,
              width: isSmallScreen ? 40 : 48,
              height: isSmallScreen ? 40 : 48,
              backdropFilter: "blur(5px)",
              border: `1px solid ${alpha(color, 0.2)}`,
            }}
          >
            {React.cloneElement(icon, {
              fontSize: isSmallScreen ? "small" : "medium",
            })}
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
              <ArrowDropUpIcon
                sx={{
                  color: theme.palette.success.main,
                  fontSize: isSmallScreen ? "1rem" : "1.25rem",
                }}
              />
            ) : (
              <ArrowDropDownIcon
                sx={{
                  color: theme.palette.error.main,
                  fontSize: isSmallScreen ? "1rem" : "1.25rem",
                }}
              />
            )}
            <Typography
              variant="caption"
              sx={{
                color:
                  trend === "up"
                    ? theme.palette.success.main
                    : theme.palette.error.main,
                fontWeight: "bold",
                fontSize: isSmallScreen ? "0.65rem" : "0.75rem",
              }}
            >
              {trendValue} {trend === "up" ? "increase" : "decrease"}
            </Typography>
          </Box>
        )}

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mt: 1,
            fontSize: isSmallScreen ? "0.65rem" : "0.75rem",
          }}
        >
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
};

const PerformanceMetric = ({ label, value, trend, trendValue }) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        py: 1,
        borderBottom: `1px solid ${theme.palette.divider}`,
        "&:last-child": {
          borderBottom: "none",
        },
      }}
    >
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ fontSize: isSmallScreen ? "0.75rem" : "0.875rem" }}
      >
        {label}
      </Typography>
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
        <Typography
          variant="body2"
          fontWeight="bold"
          sx={{ fontSize: isSmallScreen ? "0.75rem" : "0.875rem" }}
        >
          {value}
        </Typography>
        {trend === "up" ? (
          <ArrowDropUpIcon
            sx={{
              color: theme.palette.success.main,
              fontSize: isSmallScreen ? "1rem" : "1.25rem",
            }}
          />
        ) : (
          <ArrowDropDownIcon
            sx={{
              color: theme.palette.error.main,
              fontSize: isSmallScreen ? "1rem" : "1.25rem",
            }}
          />
        )}
        <Typography
          variant="caption"
          sx={{
            color:
              trend === "up"
                ? theme.palette.success.main
                : theme.palette.error.main,
            fontSize: isSmallScreen ? "0.65rem" : "0.75rem",
          }}
        >
          {trendValue}
        </Typography>
      </Box>
    </Box>
  );
};

export default CoordinatorDashboard;
