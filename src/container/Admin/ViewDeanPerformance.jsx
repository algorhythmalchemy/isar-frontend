import React, { useState, useEffect } from "react";

// --------------------- MUI COMPONENT IMPORTS ---------------------
import {
  Box,
  Grid,
  Table,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  TableContainer,
  TablePagination,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Tooltip,
  Avatar,
  CircularProgress,
  useTheme,
  useMediaQuery,
  Button,
  Collapse,
  Divider,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  styled,
} from "@mui/material";

// --------------------- MUI ICONS ---------------------
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";
import {
  Search as SearchIcon,
  Close as CloseIcon,
  Info as InfoIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Assignment as AssignmentIcon,
  Done as DoneIcon,
  Pending as PendingIcon,
  Group as GroupIcon,
  Person as PersonIcon,
  Work as WorkIcon,
} from "@mui/icons-material";

// --------------------- SERVICES & INTERNATIONALIZATION ---------------------
import {
  getPerformanceAllDean,
  getPerformanceAllTeamlead,
  getPerformanceAllReviewer,
} from "@/lib/axiosApiServices";
import { useTranslation } from "react-i18next";

// --------------------- STYLED COMPONENTS ---------------------
const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: "12px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
  transition: "transform 0.3s, box-shadow 0.3s",
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
  },
}));

// --------------------- SMALL REUSABLE DISPLAY COMPONENT ---------------------
const CountDisplay = ({ count, type }) => {
  const iconMap = {
    assigned: <AssignmentIcon fontSize="small" />,
    completed: <DoneIcon fontSize="small" />,
    pending: <PendingIcon fontSize="small" />,
  };

  const colorMap = {
    assigned: "info.main",
    completed: "success.main",
    pending: "warning.main",
  };

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      {iconMap[type]}
      <Typography color={colorMap[type]}>{count}</Typography>
    </Box>
  );
};

// ===================================================================
// ========================== MAIN COMPONENT ==========================
// ===================================================================
const ViewDeanPerformance = () => {
  // --------------------- HOOKS ---------------------
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { t } = useTranslation();

  // --------------------- STATE ---------------------
  const [deans, setDeans] = useState([]);
  const [teamLeadsByDean, setTeamLeadsByDean] = useState({});
  const [expandedRow, setExpandedRow] = useState(null);

  const [reviewers, setReviewers] = useState([]);
  const [reviewerModalOpen, setReviewerModalOpen] = useState(false);
  const [reviewerLoading, setReviewerLoading] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // --------------------- DATA LOADING ---------------------
  useEffect(() => {
    const loadDeans = async () => {
      try {
        setLoading(true);
        const res = await getPerformanceAllDean();
        const normalized = Array.isArray(res) ? res : res?.data || [];
        setDeans(normalized);
      } catch (err) {
        setError("Failed to load dean performance");
      } finally {
        setLoading(false);
      }
    };

    loadDeans();
  }, []);

  // --------------------- HANDLERS ---------------------
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setPage(0);
  };

  const handleRefresh = async () => {
    try {
      setLoading(true);
      setSearchTerm("");
      setError(null);
      setExpandedRow(null);
      setTeamLeadsByDean({});

      let res = await getPerformanceAllDean();
      const normalized = Array.isArray(res) ? res : res?.data || [];
      setDeans(normalized);
    } catch (err) {
      setError("Failed to refresh dean performance");
    } finally {
      setLoading(false);
    }
  };

  const handleRowExpand = async (deanId) => {
    if (expandedRow === deanId) return setExpandedRow(null);
    setExpandedRow(deanId);

    if (!teamLeadsByDean[deanId]) {
      let res = await getPerformanceAllTeamlead(deanId);
      const normalized = Array.isArray(res) ? res : res?.data || [];

      setTeamLeadsByDean((prev) => ({ ...prev, [deanId]: normalized }));
    }
  };

  const handleReviewerClick = async (teamLeadId) => {
    setReviewerLoading(true);
    let res = await getPerformanceAllReviewer(teamLeadId);
    const normalized = Array.isArray(res) ? res : res?.data || [];

    setReviewers(normalized);
    setReviewerModalOpen(true);
    setReviewerLoading(false);
  };

  // --------------------- FILTERING ---------------------
  const filteredDeans = deans.filter((d) =>
    d.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --------------------- LOADING / ERROR STATES ---------------------
  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress size={60} />
      </Box>
    );

  if (error)
    return (
      <Typography color="error" textAlign="center" mt={4}>
        {error}
      </Typography>
    );

  // ===================================================================
  // ========================== RENDER ==========================
  // ===================================================================
  return (
    <Box>
      {/* HEADER + SEARCH + REFRESH */}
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
          {t("Dean Performance")}
        </Typography>

        <Box
          sx={{ display: "flex", gap: 2, width: isMobile ? "100%" : "auto" }}
        >
          <TextField
            placeholder={t("Search Dean")}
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
                endAdornment: searchTerm && (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setSearchTerm("")}>
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
            sx={{ width: isMobile ? "100%" : 300 }}
          />

          <Tooltip title="Refresh data">
            <IconButton onClick={handleRefresh}>
              <RefreshOutlinedIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* TOP SUMMARY CARDS */}
      {!searchTerm && (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StyledCard>
              <CardContent>
                <Box display="flex" justifyContent="space-between">
                  <Box>
                    <Typography variant="body2" color="textSecondary">
                      {t("Total Deans")}
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                      {deans.length}
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: theme.palette.primary.light }}>
                    <PersonIcon />
                  </Avatar>
                </Box>
              </CardContent>
            </StyledCard>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StyledCard>
              <CardContent>
                <Box display="flex" justifyContent="space-between">
                  <Box>
                    <Typography variant="body2" color="textSecondary">
                      {t("Active Current Load")}
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                      {deans.reduce(
                        (acc, curr) => acc + curr.totalInProgress,
                        0
                      )}
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: theme.palette.warning.main }}>
                    <WorkIcon />
                  </Avatar>
                </Box>
              </CardContent>
            </StyledCard>
          </Grid>
        </Grid>
      )}

      {/* TABLE SECTION */}
      <StyledCard>
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell align="left">Dean</TableCell>
                <TableCell align="left">Assigned</TableCell>
                <TableCell align="left">In-Progress</TableCell>
                <TableCell align="left">Completed</TableCell>
                <TableCell align="left">Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredDeans
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((dean) => (
                  <React.Fragment key={dean.id}>
                    <TableRow hover>
                      {/* NAME */}
                      <TableCell align="left">
                        <Box display="flex" gap={2}>
                          <Avatar sx={{ bgcolor: theme.palette.primary.main }}>
                            {dean.name?.[0]}
                          </Avatar>
                          <Typography>{dean.name}</Typography>
                        </Box>
                      </TableCell>

                      {/* PERFORMANCE VALUES */}
                      <TableCell align="left">
                        <CountDisplay
                          count={dean.totalAssigned}
                          type="assigned"
                        />
                      </TableCell>
                      <TableCell align="left">
                        <CountDisplay
                          count={dean.totalInProgress}
                          type="pending"
                        />
                      </TableCell>
                      <TableCell align="left">
                        <CountDisplay
                          count={dean.totalCompleted}
                          type="completed"
                        />
                      </TableCell>

                      {/* EXPAND BUTTON */}
                      <TableCell align="left">
                        <Tooltip
                          title={
                            expandedRow === dean.id
                              ? "Hide team leads"
                              : "Show team leads"
                          }
                        >
                          <IconButton onClick={() => handleRowExpand(dean.id)}>
                            {expandedRow === dean.id ? (
                              <ExpandLessIcon />
                            ) : (
                              <ExpandMoreIcon />
                            )}
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>

                    {/* EXPANDED TEAM LEADS */}
                    <TableRow>
                      <TableCell colSpan={6} sx={{ p: 0 }}>
                        <Collapse in={expandedRow === dean.id}>
                          <Box sx={{ p: 3 }}>
                            <Typography variant="h6" display="flex" gap={1}>
                              <PersonIcon color="primary" /> TeamLeads under
                              this Dean
                            </Typography>

                            <Divider sx={{ my: 2 }} />

                            <Table size="small">
                              <TableHead>
                                <TableRow>
                                  <TableCell>TeamLead</TableCell>
                                  <TableCell>Assigned</TableCell>
                                  <TableCell>In-Progress</TableCell>
                                  <TableCell>Completed</TableCell>
                                  <TableCell>Actions</TableCell>
                                </TableRow>
                              </TableHead>

                              <TableBody>
                                {(teamLeadsByDean[dean.id] || []).map((tl) => (
                                  <TableRow key={tl.id}>
                                    <TableCell>{tl.name}</TableCell>
                                    <TableCell>
                                      <CountDisplay
                                        count={tl.totalAssigned}
                                        type="assigned"
                                      />
                                    </TableCell>
                                    <TableCell>
                                      <CountDisplay
                                        count={tl.totalInProgress}
                                        type="pending"
                                      />
                                    </TableCell>
                                    <TableCell>
                                      <CountDisplay
                                        count={tl.totalCompleted}
                                        type="completed"
                                      />
                                    </TableCell>

                                    <TableCell>
                                      <Button
                                        size="small"
                                        variant="outlined"
                                        startIcon={<InfoIcon />}
                                        onClick={() =>
                                          handleReviewerClick(tl.id)
                                        }
                                      >
                                        View Reviewers
                                      </Button>
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </Box>
                        </Collapse>
                      </TableCell>
                    </TableRow>
                  </React.Fragment>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          count={filteredDeans.length}
          page={page}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={[5, 10, 25]}
          onPageChange={(e, p) => setPage(p)}
          onRowsPerPageChange={(e) => setRowsPerPage(Number(e.target.value))}
        />
      </StyledCard>

      {/* REVIEWER MODAL */}
      <Dialog
        open={reviewerModalOpen}
        onClose={() => setReviewerModalOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box display="flex" gap={1}>
            <InfoIcon color="primary" /> Reviewer Details
          </Box>
        </DialogTitle>

        <DialogContent>
          {reviewerLoading ? (
            <Box textAlign="center" py={4}>
              <CircularProgress />
            </Box>
          ) : reviewers.length ? (
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Reviewer Type</TableCell>
                  <TableCell>Assigned</TableCell>
                  <TableCell>In-Progress</TableCell>
                  <TableCell>Completed</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {reviewers.map((rv, i) => (
                  <TableRow key={i}>
                    <TableCell>{rv.name}</TableCell>
                    <TableCell>{rv.reviewerType}</TableCell>
                    <TableCell>
                      <CountDisplay count={rv.totalAssigned} type="assigned" />
                    </TableCell>
                    <TableCell>
                      <CountDisplay count={rv.totalInProgress} type="pending" />
                    </TableCell>
                    <TableCell>
                      <CountDisplay
                        count={rv.totalCompleted}
                        type="completed"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <Typography>No reviewer data found</Typography>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default ViewDeanPerformance;
