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
  Button,
  Chip,
  Collapse,
  Divider,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  LinearProgress,
  styled,
} from "@mui/material";

import {
  Search as SearchIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
} from "@mui/icons-material";

import {
  getPerformanceAllDean,
  getPerformanceAllTeamlead,
  getPerformanceAllReviewer,
} from "@/lib/axiosApiServices";

const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: "12px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
}));

const ViewDeanPerformance = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [deans, setDeans] = useState([]);
  const [expandedRow, setExpandedRow] = useState(null);
  const [teamLeadsByDean, setTeamLeadsByDean] = useState({});
  const [reviewerModalOpen, setReviewerModalOpen] = useState(false);
  const [reviewers, setReviewers] = useState([]);
  const [reviewerLoading, setReviewerLoading] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const loadDeans = async () => {
      try {
        setLoading(true);
        let res = await getPerformanceAllDean();
        const normalized = Array.isArray(res) ? res : res?.data ? res.data : [];

        setDeans(normalized);
      } catch (err) {
        setError("Failed to load dean performance");
      } finally {
        setLoading(false);
      }
    };

    loadDeans();
  }, []);

  const handleRowExpand = async (deanId) => {
    if (expandedRow === deanId) {
      setExpandedRow(null);
      return;
    }

    setExpandedRow(deanId);

    if (!teamLeadsByDean[deanId]) {
      let res = await getPerformanceAllTeamlead(deanId);
      const normalized = Array.isArray(res) ? res : res?.data ? res.data : [];

      setTeamLeadsByDean((prev) => ({
        ...prev,
        [deanId]: normalized,
      }));
    }
  };

  const handleReviewerClick = async (teamLeadId) => {
    try {
      setReviewerLoading(true);
      let res = await getPerformanceAllReviewer(teamLeadId);

      const normalized = Array.isArray(res) ? res : res?.data ? res.data : [];

      setReviewers(normalized);
      setReviewerModalOpen(true);
    } finally {
      setReviewerLoading(false);
    }
  };

  const filteredDeans = deans.filter((d) =>
    d.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

  return (
    <Box>
      {/* HEADER */}
      <Box sx={{ mb: 3, display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h4" fontWeight="bold">
          Dean Performance
        </Typography>

        <TextField
          size="small"
          placeholder="Search Dean"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* TABLE */}
      <StyledCard>
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>Dean</TableCell>
                <TableCell align="center">Assigned</TableCell>
                <TableCell align="center">In-Progress</TableCell>
                <TableCell align="center">Completed</TableCell>
                <TableCell align="center">Pending</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredDeans
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((dean) => {
                  const pending =
                    dean.totalAssigned -
                    dean.totalCompleted -
                    dean.totalInProgress;

                  return (
                    <React.Fragment key={dean.id}>
                      <TableRow hover>
                        <TableCell>
                          <Box sx={{ display: "flex", gap: 2 }}>
                            <Avatar>{dean.name?.[0]}</Avatar>
                            <Typography>{dean.name}</Typography>
                          </Box>
                        </TableCell>

                        <TableCell align="center">
                          {dean.totalAssigned}
                        </TableCell>
                        <TableCell align="center">
                          {dean.totalInProgress}
                        </TableCell>
                        <TableCell align="center">
                          {dean.totalCompleted}
                        </TableCell>
                        <TableCell align="center">{pending}</TableCell>

                        <TableCell align="center">
                          <IconButton onClick={() => handleRowExpand(dean.id)}>
                            {expandedRow === dean.id ? (
                              <ExpandLessIcon />
                            ) : (
                              <ExpandMoreIcon />
                            )}
                          </IconButton>
                        </TableCell>
                      </TableRow>

                      {/* EXPANDED ROW → TEAMLEADS */}
                      <TableRow>
                        <TableCell colSpan={6} sx={{ p: 0 }}>
                          <Collapse in={expandedRow === dean.id}>
                            <Box sx={{ p: 3 }}>
                              <Typography variant="h6">
                                TeamLeads Under This Dean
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
                                  {(teamLeadsByDean[dean.id] || []).map(
                                    (tl) => (
                                      <TableRow key={tl.id}>
                                        <TableCell>{tl.name}</TableCell>
                                        <TableCell>
                                          {tl.totalAssigned}
                                        </TableCell>
                                        <TableCell>
                                          {tl.totalInProgress}
                                        </TableCell>
                                        <TableCell>
                                          {tl.totalCompleted}
                                        </TableCell>

                                        <TableCell>
                                          <Button
                                            variant="outlined"
                                            size="small"
                                            onClick={() =>
                                              handleReviewerClick(tl.id)
                                            }
                                          >
                                            View Reviewers
                                          </Button>
                                        </TableCell>
                                      </TableRow>
                                    )
                                  )}
                                </TableBody>
                              </Table>
                            </Box>
                          </Collapse>
                        </TableCell>
                      </TableRow>
                    </React.Fragment>
                  );
                })}
            </TableBody>
          </Table>
        </TableContainer>

        {/* PAGINATION */}
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredDeans.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(e, p) => setPage(p)}
          onRowsPerPageChange={(e) =>
            setRowsPerPage(parseInt(e.target.value, 10))
          }
        />
      </StyledCard>

      {/* REVIEWER POPUP */}
      <Dialog
        open={reviewerModalOpen}
        onClose={() => setReviewerModalOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Reviewer Details</DialogTitle>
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
                    <TableCell>{rv.totalAssigned}</TableCell>
                    <TableCell>{rv.totalInProgress}</TableCell>
                    <TableCell>{rv.totalCompleted}</TableCell>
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
