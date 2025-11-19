import React, { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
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
  Button,
  Chip,
  Collapse,
  Divider,
  Card,
  CardContent,
  Grid,
  LinearProgress,
  styled,
} from "@mui/material";
import {
  Search as SearchIcon,
  Info as InfoIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Refresh as RefreshIcon,
  Person as PersonIcon,
  Work as WorkIcon,
  Assignment as AssignmentIcon,
  Pending as PendingIcon,
  Done as DoneIcon,
} from "@mui/icons-material";

import { getPerformanceAllTeamLead } from "@/lib/axiosApiServices";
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

const ViewTeamLeadPerformance = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // RENAMED: coordinators -> teamLeads
  const [teamLeads, setTeamLeads] = useState([]);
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
        const data = await getPerformanceAllTeamLead();
        if (data) {
          setTeamLeads(data); // renamed
        } else {
          setError("No data received");
        }
      } catch (err) {
        setError(err.message || "Failed to fetch team lead data");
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
    const stabilized = array.map((el, index) => [el, index]);
    stabilized.sort((a, b) => {
      const ord = comparator(a[0], b[0]);
      if (ord !== 0) return ord;
      return a[1] - b[1];
    });
    return stabilized.map((el) => el[0]);
  };

  const getComparator = (order, orderBy) =>
    order === "desc"
      ? (a, b) => desc(a, b, orderBy)
      : (a, b) => -desc(a, b, orderBy);

  const desc = (a, b, orderBy) => {
    if (b[orderBy] < a[orderBy]) return -1;
    if (b[orderBy] > a[orderBy]) return 1;
    return 0;
  };

  const handleChangePage = (_, newPage) => setPage(newPage);

  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setPage(0);
  };

  const handleRefresh = async () => {
    try {
      setLoading(true);
      const data = await getPerformanceAllTeamLead();
      if (data) {
        setTeamLeads(data);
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

  const handleRowExpand = (id) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  const formatDate = (date) => {
    if (!date) return "Never";
    return new Date(date).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getLoadColor = (load) => {
    if (load <= 3) return "success";
    if (load <= 6) return "warning";
    return "error";
  };

  // rename coordinators → teamLeads
  const filteredTeamLeads = teamLeads.filter((tl) => {
    return (
      tl.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tl.reviewerId?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const sortedTeamLeads = stableSort(
    filteredTeamLeads,
    getComparator(order, orderBy)
  );

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "60vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Box textAlign="center">
          <CircularProgress size={60} thickness={4} />
          <Typography variant="h6" mt={2} color="textSecondary">
            Loading team lead data...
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
      {/* HEADER */}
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
        <Typography variant="h4" fontWeight="bold">
          {t("TeamLead Performance")}
        </Typography>

        <Box sx={{ display: "flex", gap: 2 }}>
          <TextField
            placeholder={t("Search TeamLead")}
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={handleSearch}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
              },
            }}
            sx={{ width: 250 }}
          />
          <Tooltip title="Refresh">
            <IconButton onClick={handleRefresh}>
              <RefreshIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* SUMMARY */}
      {!searchTerm && (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StyledCard>
              <CardContent>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Box>
                    <Typography color="textSecondary">
                      {t("Total TeamLeads")}
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                      {teamLeads.length}
                    </Typography>
                  </Box>
                  <Avatar>
                    <PersonIcon />
                  </Avatar>
                </Box>
              </CardContent>
            </StyledCard>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StyledCard>
              <CardContent>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Box>
                    <Typography color="textSecondary">
                      {t("Active Current Load")}
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                      {teamLeads.reduce((a, b) => a + b.currentLoad, 0)}
                    </Typography>
                  </Box>
                  <Avatar>
                    <WorkIcon />
                  </Avatar>
                </Box>
              </CardContent>
            </StyledCard>
          </Grid>
        </Grid>
      )}

      {/* TABLE */}
      <StyledCard>
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>
                  <TableSortLabel
                    active={orderBy === "name"}
                    direction={order}
                    onClick={() => handleRequestSort("name")}
                  >
                    {t("TeamLead")}
                  </TableSortLabel>
                </TableCell>

                <TableCell align="center">{t("Total Assign")}</TableCell>
                <TableCell align="center">{t("Total Completed")}</TableCell>
                <TableCell align="center">{t("Total Pending")}</TableCell>

                <TableCell align="center">
                  <TableSortLabel
                    active={orderBy === "currentLoad"}
                    direction={order}
                    onClick={() => handleRequestSort("currentLoad")}
                  >
                    {t("Current Load")}
                  </TableSortLabel>
                </TableCell>

                <TableCell align="center">
                  <TableSortLabel
                    active={orderBy === "lastActivityDate"}
                    direction={order}
                    onClick={() => handleRequestSort("lastActivityDate")}
                  >
                    {t("Last Active")}
                  </TableSortLabel>
                </TableCell>

                <TableCell align="center">{t("Actions")}</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {sortedTeamLeads.length > 0 ? (
                sortedTeamLeads
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((teamLead) => (
                    <React.Fragment key={teamLead.reviewerId}>
                      <TableRow hover>
                        <TableCell>
                          <Box sx={{ display: "flex", gap: 2 }}>
                            <Avatar>{teamLead.name?.[0] || "T"}</Avatar>
                            <Typography>{teamLead.name}</Typography>
                          </Box>
                        </TableCell>

                        <TableCell align="center">
                          <AssignmentCount
                            count={teamLead.totalAssigned}
                            type="assigned"
                          />
                        </TableCell>

                        <TableCell align="center">
                          <AssignmentCount
                            count={teamLead.totalCompleted}
                            type="completed"
                          />
                        </TableCell>

                        <TableCell align="center">
                          <AssignmentCount
                            count={teamLead.totalPending}
                            type="pending"
                          />
                        </TableCell>

                        <TableCell align="center">
                          <Box>
                            <Typography>{teamLead.currentLoad}</Typography>
                            <LinearProgress
                              variant="determinate"
                              value={Math.min(
                                (teamLead.currentLoad / 10) * 100,
                                100
                              )}
                              color={getLoadColor(teamLead.currentLoad)}
                              sx={{ mt: 1 }}
                            />
                          </Box>
                        </TableCell>

                        <TableCell align="center">
                          <Typography>
                            {formatDate(teamLead.lastActivityDate)}
                          </Typography>
                        </TableCell>

                        <TableCell align="center">
                          <IconButton
                            onClick={() => handleRowExpand(teamLead.reviewerId)}
                          >
                            {expandedRow === teamLead.reviewerId ? (
                              <ExpandLessIcon />
                            ) : (
                              <ExpandMoreIcon />
                            )}
                          </IconButton>
                        </TableCell>
                      </TableRow>

                      {/* EXPANDED ROW */}
                      <TableRow>
                        <TableCell colSpan={7} sx={{ p: 0 }}>
                          <Collapse
                            in={expandedRow === teamLead.reviewerId}
                            timeout="auto"
                            unmountOnExit
                          >
                            <Box sx={{ p: 3 }}>
                              <Typography variant="h6">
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
                                  {teamLead.recentAssignments?.length > 0 ? (
                                    teamLead.recentAssignments.map(
                                      (assignment, i) => (
                                        <TableRow key={i}>
                                          <TableCell>
                                            {assignment.instituteName}
                                          </TableCell>

                                          <TableCell>
                                            <Chip
                                              label={assignment.status}
                                              size="small"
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
                                            {assignment.daysPending}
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
                                            />
                                          </TableCell>
                                        </TableRow>
                                      )
                                    )
                                  ) : (
                                    <TableRow>
                                      <TableCell
                                        colSpan={6}
                                        align="center"
                                        sx={{ py: 2 }}
                                      >
                                        <Typography color="textSecondary">
                                          No recent assignments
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
                    <InfoIcon sx={{ fontSize: 60, opacity: 0.5 }} />
                    <Typography>No team leads found</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* PAGINATION */}
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={sortedTeamLeads.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </StyledCard>
    </Box>
  );
};

export default ViewTeamLeadPerformance;
