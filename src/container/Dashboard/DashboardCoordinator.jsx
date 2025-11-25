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
  Stack,
  Pagination,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import {
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import {
  Warning as PriorityIcon,
  Pending as PendingIcon,
  Refresh as RefreshIcon,
  ArrowDropUp as ArrowDropUpIcon,
  ArrowDropDown as ArrowDropDownIcon,
} from "@mui/icons-material";
import { getReviewerPerformance } from "@/lib/axiosApiServices";
import { useAuth } from "@/context/AuthContext";
import { useTranslation } from "react-i18next";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
const CoordinatorDashboard = () => {
  const [performanceData, setPerformanceData] = useState(null);
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const isMediumScreen = useMediaQuery(theme.breakpoints.between("sm", "md"));
  const [activePriority, setActivePriority] = useState("ALL");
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
    setPage(0);
  };

  const formatStatusText = (status) => {
    if (!status) return "";
    return status
      .toString()
      .toLowerCase()
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const getStatusColor = (status) => {
    if (!status) return theme.palette.text.primary;
    const lowerStatus = status.toString().toLowerCase();

    if (lowerStatus.includes("complete") || lowerStatus.includes("assigned")) {
      return "#198754";
    } else if (
      lowerStatus.includes("progress") ||
      lowerStatus.includes("process") ||
      lowerStatus.includes("pending")
    ) {
      return "#FFC107";
    }
    return theme.palette.text.primary;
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

  const formatDaysPending = (days) => {
    if (days === null) return "N/A";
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

  const PRIORITY_LABELS = {
    ALL: "All",
    ASSIGNED: "Assigned",
    COMPLETE: "Completed",
    PENDING: "Pending",
  };

  const renderRightLabels = (props) => {
    const { index, name, percent } = props;
    const baseX = 180;
    const baseY = 80;
    const spacing = 24;
    const y = baseY + index * spacing;

    return (
      <text
        x={baseX}
        y={y}
        fill="#000"
        textAnchor="start"
        dominantBaseline="central"
        style={{ fontSize: "14px", fontWeight: "bold" }}
      >
        {`${name}: ${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };
  const pageCount = Math.max(
    1,
    Math.ceil(filteredAssignments.length / rowsPerPage)
  );
  return (
    <Box
      sx={{
        p: isSmallScreen ? 2 : isMediumScreen ? 2 : 2.5,
        width: "100%",
        minHeight: "auto",
        display: "flex",
        flexDirection: "column",
        gap: isSmallScreen ? 2 : 1,
      }}
    >
      {/* Header Section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box>
          <Typography variant="h6" color="#8E8E8E">
            {t("Welcome_back")}, <b>{performanceData.name.toUpperCase()} ! </b>
          </Typography>
        </Box>
      </Box>

      {/* First Cards - Stats */}
      <Grid
        container
        spacing={isSmallScreen ? 1 : 2}
        sx={{
          flexGrow: 1,
          display: "flex",
          flexWrap: "wrap",
          mb: 2,
        }}
      >
        {/* Total Assigned */}
        <Grid
          size={{ xs: 12, sm: 6, md: 6, lg: 4, xl: 3 }}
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
            title={t("Total_Assigned")}
            value={performanceData.totalAssigned}
            icon={
              <img
                src="/dashboardImages/totalAssign.png"
                alt="Assigned Icon"
                style={{
                  width: 50,
                  height: 50,
                }}
              />
            }
            color={theme.palette.primary.main}
            description={t("Total_IRBAs_assigned")}
            fixedHeight
          />
        </Grid>

        {/* Completed */}
        <Grid
          size={{ xs: 12, sm: 6, md: 6, lg: 4, xl: 3 }}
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
            title={t("Completed")}
            value={performanceData.totalCompleted}
            icon={
              <img
                src="/dashboardImages/complete.png"
                alt="Assigned Icon"
                style={{
                  width: 50,
                  height: 50,
                }}
              />
            }
            color={theme.palette.success.main}
            description={t("Reviewed_IRBAs")}
            fixedHeight
            secondaryValue={`${performanceData.completionRate.toFixed(2)}% ${t(
              "completion"
            )}`}
          />
        </Grid>

        {/* Pending */}
        <Grid
          size={{ xs: 12, sm: 6, md: 6, lg: 4, xl: 3 }}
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
            title={t("Pending")}
            value={performanceData.totalPending}
            icon={
              <img
                src="/dashboardImages/pending.png"
                alt="Assigned Icon"
                style={{
                  width: 50,
                  height: 50,
                }}
              />
            }
            color={theme.palette.warning.main}
            description={t("Awaiting_review")}
            fixedHeight
            secondaryValue={`${t("Current_load")}: ${
              performanceData.currentLoad
            }`}
          />
        </Grid>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, lg: 12, xl: 3 }}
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
              height: "auto",
              display: "flex",
              flexDirection: "column",
              backgroundColor: "transparent",

              border: "2px solid #162F6A",
              "&:hover": {
                boxShadow: theme.shadows[3],
              },
            }}
          >
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography textAlign={"center"} variant="h6" gutterBottom>
                {t("Completion_Progress")}
              </Typography>
              <Box sx={{ height: 170 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={[
                        {
                          name: t("Completed"),
                          value: performanceData.totalCompleted,
                          color: theme.palette.success.main,
                        },
                        {
                          name: t("Pending"),
                          value: performanceData.totalPending,
                          color: theme.palette.warning.main,
                        },
                      ]}
                      cx="50%"
                      cy="55%"
                      outerRadius={60}
                      innerRadius={32}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) =>
                        `${name}: ${(percent * 100).toFixed(0)}%`
                      }
                    >
                      {["#162F6A", "#5279D7"].map((color, index) => (
                        <Cell key={`cell-${index}`} fill={color} />
                      ))}
                    </Pie>
                    <RechartsTooltip
                      formatter={(value, name) => [value, name]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Second Row -  Assignments */}
      <Grid
        container
        spacing={isSmallScreen ? 1 : 2}
        sx={{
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
          <TableContainer
            component={Paper}
            sx={{
              borderRadius: 2,

              width: "100%",
              minWidth: "100%",
              overflow: "auto",
            }}
          >
            {/* Combined Title and Filter Row */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 4,
                flexDirection: isSmallScreen ? "column" : "row",
                gap: isSmallScreen ? 2 : 0,
              }}
            >
              <Typography variant="h6" fontWeight="semibold">
                {t("Recent_Assignments")}
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  flexWrap: "wrap",
                }}
              >
                <Paper elevation={0}>
                  <Box
                    sx={{
                      display: "flex",
                      gap: 1,
                      flexWrap: "wrap",
                      mr: isSmallScreen ? 0 : 2,
                    }}
                  >
                    {["ALL", "ASSIGNED", "COMPLETE", "PENDING"].map(
                      (priority) => (
                        <Chip
                          key={t(priority)}
                          label={`${t(PRIORITY_LABELS[priority])} (${
                            priorityCounts[priority]
                          })`}
                          onClick={() => handlePriorityFilter(priority)}
                          variant={
                            activePriority === priority ? "filled" : "outlined"
                          }
                          color={
                            priority === "ASSIGNED"
                              ? "success"
                              : priority === "COMPLETE"
                              ? "success"
                              : priority === "PENDING"
                              ? "warning"
                              : "info"
                          }
                          sx={{
                            fontWeight:
                              activePriority === priority ? "bold" : "normal",
                            cursor: "pointer",
                            borderRadius: 6,
                            px: 1,
                            p: 1,
                          }}
                        />
                      )
                    )}
                  </Box>
                </Paper>
              </Box>
            </Box>

            {/* Table Content */}
            {filteredAssignments.length > 0 ? (
              <>
                <Table
                  sx={{
                    minWidth: 650,
                    width: "100%",
                  }}
                  aria-label="assignments table"
                >
                  <TableHead>
                    <TableRow
                      sx={{
                        background: `linear-gradient(135deg, ${alpha(
                          theme.palette.primary.main,
                          0.05
                        )} 0%, ${alpha(
                          theme.palette.primary.main,
                          0.03
                        )} 100%)`,
                      }}
                    >
                      <TableCell
                        sx={{ fontWeight: "semibold", color: "#606060" }}
                        sortDirection={
                          orderBy === "instituteName" ? order : false
                        }
                      >
                        <TableSortLabel
                          active={orderBy === "instituteName"}
                          direction={
                            orderBy === "instituteName" ? order : "asc"
                          }
                          onClick={() => handleRequestSort("instituteName")}
                        >
                          {t("Institute")}
                        </TableSortLabel>
                      </TableCell>
                      <TableCell
                        sx={{ fontWeight: "semibold", color: "#606060" }}
                        sortDirection={orderBy === "status" ? order : false}
                      >
                        <TableSortLabel
                          active={orderBy === "status"}
                          direction={orderBy === "status" ? order : "asc"}
                          onClick={() => handleRequestSort("status")}
                        >
                          {t("Status")}
                        </TableSortLabel>
                      </TableCell>
                      {!isSmallScreen && (
                        <TableCell
                          sx={{ fontWeight: "semibold", color: "#606060" }}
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
                            {t("Days_Pending")}
                          </TableSortLabel>
                        </TableCell>
                      )}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {displayedAssignments?.map((assignment, index) => (
                      <TableRow
                        key={assignment.assignmentId}
                        hover
                        sx={{
                          "&:last-child td, &:last-child th": { border: 0 },

                          backgroundColor:
                            index % 2 === 0 ? "#ffffff" : "#F2F5FB",
                          "&:hover": {
                            background: `linear-gradient(135deg, ${alpha(
                              theme.palette.primary.main,
                              0.05
                            )} 0%, ${alpha(
                              theme.palette.primary.main,
                              0.02
                            )} 100%)`,
                          },
                        }}
                      >
                        <TableCell>
                          <Tooltip title={assignment.instituteName}>
                            <Typography
                              variant="body2"
                              sx={{
                                fontWeight: 500,
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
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
                            <Typography
                              variant="body2"
                              fontWeight="bold"
                              sx={{
                                color: getStatusColor(assignment.status),
                              }}
                            >
                              {formatStatusText(assignment.status)}
                            </Typography>
                          </Box>
                        </TableCell>
                        {!isSmallScreen && (
                          <TableCell>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                              }}
                            >
                              <AccessTimeIcon fontSize="small" />
                              <Typography variant="body2" fontWeight={500}>
                                {formatDaysPending(assignment.daysPending)}
                              </Typography>
                            </Box>
                          </TableCell>
                        )}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <Box
                  sx={{
                    border: "2px solid #EBEAEA",
                    boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.3)",
                    borderBottomLeftRadius: 10,
                    borderBottomRightRadius: 10,
                    mt: 2,
                    p: 2,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexDirection: isSmallScreen ? "column" : "row",
                    gap: 2,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      {`Showing ${Math.min(
                        filteredAssignments.length,
                        page * rowsPerPage + 1
                      )} - ${Math.min(
                        filteredAssignments.length,
                        (page + 1) * rowsPerPage
                      )} of ${filteredAssignments.length}`}
                    </Typography>
                  </Box>

                  <Stack direction="row" spacing={2} alignItems="center">
                    <Pagination
                      count={pageCount}
                      page={page + 1}
                      onChange={(e, value) => {
                        setPage(value - 1);
                      }}
                      shape="rounded"
                      variant="outlined"
                      color="primary"
                    />

                    <FormControl size="small" sx={{ minWidth: 100 }}>
                      <InputLabel id="rows-per-page-label">Rows</InputLabel>
                      <Select
                        labelId="rows-per-page-label"
                        value={rowsPerPage}
                        label="Rows"
                        onChange={handleChangeRowsPerPage}
                      >
                        <MenuItem value={5}>5</MenuItem>
                        <MenuItem value={10}>10</MenuItem>
                        <MenuItem value={25}>25</MenuItem>
                      </Select>
                    </FormControl>
                  </Stack>
                </Box>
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
  fixedHeight = false,
}) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Card
      sx={{
        height: fixedHeight ? (isSmallScreen ? 200 : 250) : "80%",
        borderRadius: 2,
        position: "relative",
        overflow: "hidden",
        border: "2px solid #162F6A",
      }}
    >
      <CardContent
        sx={{ p: isSmallScreen ? 1.5 : 2, position: "relative", zIndex: 1 }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            mb: 1,
            mt: 4,
          }}
        >
          <Avatar
            sx={{
              bgcolor: "transparent",
              color: color,
              width: isSmallScreen ? 40 : 50,
              height: isSmallScreen ? 40 : 50,
              mb: 2,
            }}
          >
            {React.cloneElement(icon, {
              fontSize: isSmallScreen ? "small" : "medium",
            })}
          </Avatar>
          <Typography
            gutterBottom
            variant={isSmallScreen ? "h6" : "h1"}
            sx={{
              fontWeight: 700,
            }}
          >
            {value}
          </Typography>
          <Typography
            variant={isSmallScreen ? "h6" : "h6"}
            color="text.secondary"
            gutterBottom
            sx={{
              fontWeight: 600,
            }}
          >
            {title}
          </Typography>

          {secondaryValue && (
            <Typography
              variant={isSmallScreen ? "body2" : "h6"}
              color="#B3B3B3"
            >
              {secondaryValue}
            </Typography>
          )}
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
      </CardContent>
    </Card>
  );
};

export default CoordinatorDashboard;
