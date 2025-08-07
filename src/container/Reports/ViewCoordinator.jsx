import React, { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  CircularProgress,
  TablePagination,
  TextField,
  InputAdornment,
  IconButton,
  Tooltip,
  Avatar,
  useTheme,
  useMediaQuery,
  TableSortLabel,
  Badge,
  Button,
  Chip,
  Collapse,
  Divider,
  Card,
  CardHeader,
  CardContent,
  Grid,
  LinearProgress,
  styled,
} from "@mui/material";
import {
  Search as SearchIcon,
  Close as CloseIcon,
  Info as InfoIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Refresh as RefreshIcon,
  Person as PersonIcon,
  Work as WorkIcon,
  CheckCircle as CheckCircleIcon,
  AccessTime as AccessTimeIcon,
  Schedule as ScheduleIcon,
  TrendingUp as TrendingUpIcon,
  Assignment as AssignmentIcon,
  Pending as PendingIcon,
  Done as DoneIcon,
} from "@mui/icons-material";
import { visuallyHidden } from "@mui/utils";

import { getPerformanceAllCoordinator } from "@/lib/axiosApiServices";
import { useTranslation } from "react-i18next";

const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: "12px",
  boxShadow: "0 4px 20px 0 rgba(0,0,0,0.08)",
  transition: "transform 0.3s, box-shadow 0.3s",
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: "0 8px 24px 0 rgba(0,0,0,0.12)",
  },
}));

const PerformanceBadge = styled(Chip)(({ theme, score }) => {
  let color;
  if (score >= 8) color = theme.palette.success.main;
  else if (score >= 5) color = theme.palette.warning.main;
  else color = theme.palette.error.main;

  return {
    backgroundColor: `${color}20`,
    color: color,
    fontWeight: 600,
    borderRadius: "12px",
    padding: theme.spacing(0.5),
  };
});

const AssignmentCount = ({ count, type }) => {
  const theme = useTheme();
  const iconMap = {
    assigned: <AssignmentIcon fontSize="small" />,
    completed: <DoneIcon fontSize="small" />,
    pending: <PendingIcon fontSize="small" />,
  };

  const colorMap = {
    assigned: theme.palette.info.main,
    completed: theme.palette.success.main,
    pending: theme.palette.warning.main,
  };

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      {iconMap[type]}
      <Typography variant="body2" color={colorMap[type]}>
        {count}
      </Typography>
    </Box>
  );
};

const ViewCoordinator = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [coordinators, setCoordinators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedRow, setExpandedRow] = useState(null);
  const [order, setOrder] = useState("desc");
  const [orderBy, setOrderBy] = useState("lastActivityDate");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getPerformanceAllCoordinator();
        if (data) {
          setCoordinators(data);
        } else {
          setError("No data received");
        }
      } catch (err) {
        setError(err.message || "Failed to fetch coordinator data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const stableSort = (array, comparator) => {
    const stabilizedThis = array.map((el, index) => [el, index]);
    stabilizedThis.sort((a, b) => {
      const order = comparator(a[0], b[0]);
      if (order !== 0) return order;
      return a[1] - b[1];
    });
    return stabilizedThis.map((el) => el[0]);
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

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
    setPage(0);
  };

  const handleRefresh = async () => {
    try {
      setLoading(true);
      const data = await getPerformanceAllCoordinator();
      if (data) {
        setCoordinators(data);
        setError(null);
      } else {
        setError("No data received");
      }
    } catch (err) {
      setError(err.message || "Failed to refresh data");
    } finally {
      setLoading(false);
    }
  };

  const handleRowExpand = (reviewerId) => {
    setExpandedRow(expandedRow === reviewerId ? null : reviewerId);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Never";
    const options = {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getCompletionRateColor = (rate) => {
    if (rate >= 75) return "success";
    if (rate >= 50) return "info";
    if (rate >= 25) return "warning";
    return "error";
  };

  const getLoadColor = (load) => {
    if (load <= 3) return "success";
    if (load <= 6) return "warning";
    return "error";
  };

  const filteredCoordinators = coordinators.filter((coordinator) => {
    return (
      coordinator.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coordinator.reviewerId?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const sortedCoordinators = stableSort(
    filteredCoordinators,
    getComparator(order, orderBy)
  );

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "60vh",
        }}
      >
        <Box textAlign="center">
          <CircularProgress size={60} thickness={4} />
          <Typography variant="h6" mt={2} color="textSecondary">
            Loading coordinator data...
          </Typography>
        </Box>
      </Box>
    );
  }

  if (error) {
    return (
      <StyledCard sx={{ p: 4, textAlign: "center" }}>
        <Box color={theme.palette.error.main} mb={2}>
          <InfoIcon fontSize="large" />
        </Box>
        <Typography variant="h6" gutterBottom>
          Error Loading Data
        </Typography>
        <Typography color="textSecondary" paragraph>
          {error}
        </Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={handleRefresh}
          startIcon={<RefreshIcon />}
          sx={{ mt: 2 }}
        >
          Retry
        </Button>
      </StyledCard>
    );
  }

  return (
    <Box sx={{ width: "100%" }}>
      {/* Header Section */}
      <Box
        sx={{
          mb: 4,
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          justifyContent: "space-between",
          alignItems: isMobile ? "flex-start" : "center",
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h4" component="h1" fontWeight="bold">
            {t("Coordinator Performance")}
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            gap: 2,
            width: isMobile ? "100%" : "auto",
            mt: isMobile ? 2 : 0,
          }}
        >
          <TextField
            variant="outlined"
            size="small"
            placeholder={t("Search Coordinator")}
            value={searchTerm}
            onChange={handleSearch}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
                endAdornment: searchTerm && (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      onClick={() => setSearchTerm("")}
                      edge="end"
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ),
                sx: {
                  borderRadius: "12px",
                  backgroundColor: theme.palette.background.paper,
                },
              },
            }}
            sx={{
              width: isMobile ? "100%" : 300,
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
              },
            }}
          />
          <Tooltip title="Refresh data">
            <IconButton
              onClick={handleRefresh}
              sx={{
                backgroundColor: theme.palette.background.paper,
                borderRadius: "12px",
                "&:hover": {
                  backgroundColor: theme.palette.action.hover,
                },
              }}
            >
              <RefreshIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* Summary Cards */}
      {!searchTerm && (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StyledCard>
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Box>
                    <Typography
                      variant="body2"
                      color="textSecondary"
                      gutterBottom
                    >
                      {t("Total Coordinators")}
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                      {coordinators.length}
                    </Typography>
                  </Box>
                  <Avatar
                    sx={{
                      backgroundColor: theme.palette.primary.light,
                      color: theme.palette.primary.contrastText,
                    }}
                  >
                    <PersonIcon />
                  </Avatar>
                </Box>
              </CardContent>
            </StyledCard>
          </Grid>
          {/* <Grid size={{xs:12,sm:6,md:4}}>
            <StyledCard>
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Box>
                    <Typography
                      variant="body2"
                      color="textSecondary"
                      gutterBottom
                    >
                      Avg. Completion Rate
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                      {(
                        coordinators.reduce(
                          (acc, curr) => acc + curr.completionRate,
                          0
                        ) / coordinators.length
                      ).toFixed(2)}
                      %
                    </Typography>
                  </Box>
                  <Avatar
                    sx={{
                      backgroundColor: theme.palette.success.light,
                      color: theme.palette.success.main,
                    }}
                  >
                    <TrendingUpIcon />
                  </Avatar>
                </Box>
              </CardContent>
            </StyledCard>
          </Grid> */}
          {/* <Grid size={{xs:12,sm:6,md:4}}>
            <StyledCard>
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Box>
                    <Typography
                      variant="body2"
                      color="textSecondary"
                      gutterBottom
                    >
                      Avg. Review Time
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                      {(
                        coordinators.reduce(
                          (acc, curr) => acc + curr.avgReviewTimeHours,
                          0
                        ) /
                        coordinators.length /
                        24
                      ).toFixed(2)}
                      d
                    </Typography>
                  </Box>
                  <Avatar
                    sx={{
                      backgroundColor: theme.palette.info.light,
                      color: theme.palette.info.main,
                    }}
                  >
                    <AccessTimeIcon />
                  </Avatar>
                </Box>
              </CardContent>
            </StyledCard>
          </Grid> */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StyledCard>
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Box>
                    <Typography
                      variant="body2"
                      color="textSecondary"
                      gutterBottom
                    >
                      {t("Active Current Load")}
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                      {coordinators.reduce(
                        (acc, curr) => acc + curr.currentLoad,
                        0
                      )}
                    </Typography>
                  </Box>
                  <Avatar
                    sx={{
                      backgroundColor: theme.palette.warning.main,
                      color: theme.palette.warning.contrastText,
                    }}
                  >
                    <WorkIcon />
                  </Avatar>
                </Box>
              </CardContent>
            </StyledCard>
          </Grid>
        </Grid>
      )}

      {/* Main Table */}
      <StyledCard>
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table
            stickyHeader
            aria-label="coordinator performance table"
            size="medium"
          >
            <TableHead>
              <TableRow>
                <TableCell
                  sx={{ backgroundColor: theme.palette.background.paper }}
                >
                  <TableSortLabel
                    active={orderBy === "name"}
                    direction={orderBy === "name" ? order : "asc"}
                    onClick={() => handleRequestSort("name")}
                  >
                    {t("Coordinator")}
                    {orderBy === "name" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ backgroundColor: theme.palette.background.paper }}
                >
                  {t("Total Assign")}
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ backgroundColor: theme.palette.background.paper }}
                >
                  {t("Total Completed")}
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ backgroundColor: theme.palette.background.paper }}
                >
                  {t("Total Pending")}
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ backgroundColor: theme.palette.background.paper }}
                >
                  <TableSortLabel
                    active={orderBy === "currentLoad"}
                    direction={orderBy === "currentLoad" ? order : "asc"}
                    onClick={() => handleRequestSort("currentLoad")}
                  >
                    {t("Current Load")}
                    {orderBy === "currentLoad" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
                {/* <TableCell
                  align="center"
                  sx={{ backgroundColor: theme.palette.background.paper }}
                >
                  <TableSortLabel
                    active={orderBy === "completionRate"}
                    direction={orderBy === "completionRate" ? order : "asc"}
                    onClick={() => handleRequestSort("completionRate")}
                  >
                    Completion
                    {orderBy === "completionRate" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell> */}
                {/* <TableCell
                  align="center"
                  sx={{ backgroundColor: theme.palette.background.paper }}
                >
                  <TableSortLabel
                    active={orderBy === "avgReviewTimeHours"}
                    direction={orderBy === "avgReviewTimeHours" ? order : "asc"}
                    onClick={() => handleRequestSort("avgReviewTimeHours")}
                  >
                    Avg. Time
                    {orderBy === "avgReviewTimeHours" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell> */}

                <TableCell
                  align="center"
                  sx={{ backgroundColor: theme.palette.background.paper }}
                >
                  <TableSortLabel
                    active={orderBy === "lastActivityDate"}
                    direction={orderBy === "lastActivityDate" ? order : "asc"}
                    onClick={() => handleRequestSort("lastActivityDate")}
                  >
                    {t("Last Active")}
                    {orderBy === "lastActivityDate" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ backgroundColor: theme.palette.background.paper }}
                >
                  {t("Actions")}
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sortedCoordinators.length > 0 ? (
                sortedCoordinators
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((coordinator) => (
                    <React.Fragment key={coordinator.reviewerId}>
                      <TableRow hover>
                        <TableCell>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 2,
                            }}
                          >
                            <Avatar
                              sx={{
                                width: 40,
                                height: 40,
                                bgcolor: theme.palette.primary.main,
                              }}
                            >
                              {coordinator.name?.charAt(0) || "C"}
                            </Avatar>
                            <Box>
                              <Typography fontWeight="medium">
                                {coordinator.name || "-"}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              gap: 1,
                              alignItems: "center",
                            }}
                          >
                            <AssignmentCount
                              count={coordinator.totalAssigned || 0}
                              type="assigned"
                            />
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              gap: 1,
                              alignItems: "center",
                            }}
                          >
                            <AssignmentCount
                              count={coordinator.totalCompleted || 0}
                              type="completed"
                            />
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              gap: 1,
                              alignItems: "center",
                            }}
                          >
                            <AssignmentCount
                              count={coordinator.totalPending || 0}
                              type="pending"
                            />
                          </Box>
                        </TableCell>

                        <TableCell align="center">
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              gap: 1,
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                              }}
                            >
                              <WorkIcon
                                fontSize="small"
                                color={getLoadColor(coordinator.currentLoad)}
                              />
                              <Typography variant="body2">
                                {coordinator.currentLoad} active
                              </Typography>
                            </Box>
                            <LinearProgress
                              variant="determinate"
                              value={Math.min(
                                (coordinator.currentLoad / 10) * 100,
                                100
                              )}
                              color={getLoadColor(coordinator.currentLoad)}
                              sx={{
                                height: 6,
                                borderRadius: 3,
                              }}
                            />
                          </Box>
                        </TableCell>
                        {/* <TableCell align="center">
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              gap: 1,
                            }}
                          >
                            <PerformanceBadge
                              label={`${coordinator.completionRate.toFixed(
                                2
                              )}%`}
                              score={coordinator.completionRate / 10}
                              icon={<TrendingUpIcon fontSize="small" />}
                            />
                            <LinearProgress
                              variant="determinate"
                              value={coordinator.completionRate}
                              color={getCompletionRateColor(
                                coordinator.completionRate
                              )}
                              sx={{
                                height: 6,
                                borderRadius: 3,
                              }}
                            />
                          </Box>
                        </TableCell> */}
                        {/* <TableCell align="center">
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              gap: 1,
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 1,
                              }}
                            >
                              <ScheduleIcon fontSize="small" color="action" />
                              <Typography>
                                {(coordinator.avgReviewTimeHours / 24).toFixed(
                                  2
                                )}{" "}
                                days
                              </Typography>
                            </Box>
                            <PerformanceBadge
                              label={`Score: ${coordinator.reviewingSpeedScore.toFixed(
                                2
                              )}`}
                              score={coordinator.reviewingSpeedScore}
                              icon={<AccessTimeIcon fontSize="small" />}
                            />
                          </Box>
                        </TableCell> */}

                        <TableCell align="center">
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              gap: 0.5,
                            }}
                          >
                            <Typography>
                              {formatDate(coordinator.lastActivityDate)}
                            </Typography>
                            <Chip
                              label={
                                coordinator.daysSinceActivity === 0
                                  ? "Today"
                                  : `${coordinator.daysSinceActivity} days ago`
                              }
                              size="small"
                              color={
                                coordinator.daysSinceActivity === 0
                                  ? "success"
                                  : coordinator.daysSinceActivity > 7
                                  ? "error"
                                  : "warning"
                              }
                              variant="outlined"
                            />
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <Tooltip
                            title={
                              expandedRow === coordinator.reviewerId
                                ? "Hide details"
                                : "Show details"
                            }
                          >
                            <IconButton
                              size="small"
                              onClick={() =>
                                handleRowExpand(coordinator.reviewerId)
                              }
                              sx={{
                                backgroundColor:
                                  expandedRow === coordinator.reviewerId
                                    ? theme.palette.action.selected
                                    : "transparent",
                                borderRadius: "50%",
                              }}
                            >
                              {expandedRow === coordinator.reviewerId ? (
                                <ExpandLessIcon />
                              ) : (
                                <ExpandMoreIcon />
                              )}
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell colSpan={7} sx={{ p: 0, borderBottom: 0 }}>
                          <Collapse in={expandedRow === coordinator.reviewerId}>
                            <Box
                              sx={{
                                p: 3,
                                backgroundColor:
                                  theme.palette.background.default,
                              }}
                            >
                              <Typography
                                variant="h6"
                                gutterBottom
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 1,
                                }}
                              >
                                <InfoIcon color="primary" />
                                {t("Recent Assignments")}
                              </Typography>
                              <Divider sx={{ mb: 2 }} />
                              <Table size="small">
                                <TableHead>
                                  <TableRow>
                                    <TableCell>{t("Institute")}</TableCell>
                                    <TableCell>{t("Status")}</TableCell>
                                    <TableCell>{t("Assigned Date")}</TableCell>
                                    <TableCell>
                                      {t("Completion Date")}
                                    </TableCell>
                                    <TableCell>{t("Days Pending")}</TableCell>
                                    <TableCell>{t("Progress")}</TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {coordinator.recentAssignments?.length > 0 ? (
                                    coordinator.recentAssignments.map(
                                      (assignment, index) => (
                                        <TableRow key={index} hover>
                                          <TableCell>
                                            {assignment.instituteName}
                                          </TableCell>
                                          <TableCell>
                                            <Chip
                                              label={assignment.status.replace(
                                                "_",
                                                " "
                                              )}
                                              size="small"
                                              color={
                                                assignment.status ===
                                                "COMPLETED"
                                                  ? "success"
                                                  : assignment.status ===
                                                    "REASSIGNED"
                                                  ? "error"
                                                  : "primary"
                                              }
                                              icon={
                                                assignment.status ===
                                                "COMPLETED" ? (
                                                  <CheckCircleIcon fontSize="small" />
                                                ) : null
                                              }
                                            />
                                          </TableCell>
                                          <TableCell>
                                            {formatDate(
                                              assignment.assignmentDate
                                            )}
                                          </TableCell>
                                          <TableCell>
                                            {formatDate(
                                              assignment.completedDate
                                            )}
                                          </TableCell>
                                          <TableCell>
                                            {assignment.daysPending !== null ? (
                                              <Box
                                                sx={{
                                                  display: "flex",
                                                  alignItems: "center",
                                                  gap: 1,
                                                }}
                                              >
                                                <ScheduleIcon
                                                  fontSize="small"
                                                  color={
                                                    assignment.daysPending > 7
                                                      ? "error"
                                                      : assignment.daysPending >
                                                        3
                                                      ? "warning"
                                                      : "success"
                                                  }
                                                />
                                                <Typography>
                                                  {assignment.daysPending === 0
                                                    ? "Today"
                                                    : `${assignment.daysPending} days`}
                                                </Typography>
                                              </Box>
                                            ) : (
                                              "N/A"
                                            )}
                                          </TableCell>
                                          <TableCell>
                                            <LinearProgress
                                              variant="determinate"
                                              value={
                                                assignment.status ===
                                                "COMPLETED"
                                                  ? 100
                                                  : assignment.status ===
                                                    "IN_PROGRESS"
                                                  ? 50
                                                  : 10
                                              }
                                              color={
                                                assignment.status ===
                                                "COMPLETED"
                                                  ? "success"
                                                  : assignment.status ===
                                                    "IN_PROGRESS"
                                                  ? "primary"
                                                  : "secondary"
                                              }
                                              sx={{
                                                height: 8,
                                                borderRadius: 4,
                                              }}
                                            />
                                          </TableCell>
                                        </TableRow>
                                      )
                                    )
                                  ) : (
                                    <TableRow>
                                      <TableCell
                                        colSpan={5}
                                        align="center"
                                        sx={{ py: 2 }}
                                      >
                                        <Typography
                                          variant="body2"
                                          color="textSecondary"
                                        >
                                          No recent assignments found
                                        </Typography>
                                      </TableCell>
                                    </TableRow>
                                  )}
                                </TableBody>
                              </Table>
                            </Box>
                          </Collapse>
                        </TableCell>
                      </TableRow>
                    </React.Fragment>
                  ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 2,
                      }}
                    >
                      <InfoIcon
                        color="disabled"
                        sx={{ fontSize: 60, opacity: 0.5 }}
                      />
                      <Typography variant="h6" color="textSecondary">
                        No coordinators found
                      </Typography>
                      {searchTerm && (
                        <Button
                          variant="outlined"
                          color="primary"
                          onClick={() => setSearchTerm("")}
                          startIcon={<CloseIcon />}
                        >
                          Clear search
                        </Button>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={sortedCoordinators.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          sx={{
            borderTop: `1px solid ${theme.palette.divider}`,
            "& .MuiTablePagination-toolbar": {
              padding: 2,
            },
          }}
        />
      </StyledCard>
    </Box>
  );
};

export default ViewCoordinator;
