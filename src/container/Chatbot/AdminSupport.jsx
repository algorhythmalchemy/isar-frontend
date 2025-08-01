"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  Tab,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  CircularProgress,
  Alert,
  Chip,
  Avatar,
  Typography,
  Pagination,
  Stack,
  Card,
  CardContent,
  Tooltip,
  IconButton,
  Skeleton,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import {
  KeyboardArrowUp,
  KeyboardArrowDown,
  UnfoldMore,
  Email,
  CheckCircle,
  Error as ErrorIcon,
  SentimentDissatisfied,
  Refresh,
  FilterList,
  ChatBubbleOutline,
  DoneAll,
} from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import { GetLiveChatQuery, ReslovedQuery } from "@/lib/axiosApiServices";

// Styled components
const StyledTableHead = styled(TableHead)(({ theme }) => ({
  background: theme.palette.primary.main,
  "& .MuiTableCell-head": {
    color: theme.palette.common.white,
    fontWeight: 500,
    fontSize: "0.75rem",
    lineHeight: 1.5,
    padding: theme.spacing(1, 2),
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    borderBottom: "none",
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:hover": {
    backgroundColor: theme.palette.action.hover,
  },
  "& .MuiTableCell-root": {
    padding: theme.spacing(1.5, 2),
  },
  "&:last-child .MuiTableCell-root": {
    borderBottom: "none",
  },
}));

const StatusChip = styled(Chip)(({ theme }) => ({
  fontSize: "0.6875rem",
  height: 20,
  fontWeight: 500,
}));

function AdminSupport() {
  const [userQuery, setUserQuery] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [tabIndex, setTabIndex] = useState(0);
  const [page, setPage] = useState(1);
  const [rowsPerPage] = useState(10);
  const [domain, setDomain] = useState("");
  const [sortField, setSortField] = useState("updatedAt");
  const [sortDirection, setSortDirection] = useState("desc");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const fetchData = useCallback(async () => {
    const loading = page === 1 ? setIsLoading : setIsRefreshing;
    loading(true);
    setError(null);
    const status = tabIndex === 0 ? "pending" : "resolved";

    try {
      const res = await GetLiveChatQuery(status, page, rowsPerPage, domain);

      if (!res || !Array.isArray(res.data)) {
        throw new Error("Invalid API response structure");
      }

      const sortedData = sortData(res.data);
      setUserQuery(sortedData);
      setTotalItems(res.total_items || 0);
    } catch (err) {
      console.error("Failed to fetch data:", err);
      setError("Failed to load queries. Please try again.");
      setUserQuery([]);
      setTotalItems(0);
    } finally {
      loading(false);
    }
  }, [tabIndex, page, rowsPerPage, domain, sortField, sortDirection]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const sortData = (data) => {
    return [...data].sort((a, b) => {
      let valueA = a[sortField] || "";
      let valueB = b[sortField] || "";

      if (sortField === "updatedAt" || sortField === "createdAt") {
        const dateA = valueA ? new Date(valueA).getTime() : 0;
        const dateB = valueB ? new Date(valueB).getTime() : 0;
        return sortDirection === "asc" ? dateA - dateB : dateB - dateA;
      } else if (typeof valueA === "number" && typeof valueB === "number") {
        return sortDirection === "asc" ? valueA - valueB : valueB - valueA;
      } else {
        valueA = String(valueA).toLowerCase();
        valueB = String(valueB).toLowerCase();
        if (valueA < valueB) return sortDirection === "asc" ? -1 : 1;
        if (valueA > valueB) return sortDirection === "asc" ? 1 : -1;
        return 0;
      }
    });
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const handleResolveQuery = async (id) => {
    try {
      await ReslovedQuery(id, "Admin Name", "admin-id");
      fetchData();
    } catch (error) {
      console.error("Failed to resolve query:", error);
      setError("Failed to mark query as resolved.");
    }
  };

  const handleTabChange = (event, newIndex) => {
    setTabIndex(newIndex);
    setPage(1);
  };

  const handleDomainChange = (event) => {
    setDomain(event.target.value);
    setPage(1);
  };

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  const handleRefresh = () => {
    fetchData();
  };

  const SortIcon = ({ field }) => {
    if (sortField === field) {
      return sortDirection === "asc" ? (
        <KeyboardArrowUp fontSize="small" />
      ) : (
        <KeyboardArrowDown fontSize="small" />
      );
    }
    return <UnfoldMore fontSize="small" sx={{ opacity: 0.5 }} />;
  };

  const totalPages = Math.ceil(totalItems / rowsPerPage);
  const startItem = (page - 1) * rowsPerPage + 1;
  const endItem = Math.min(page * rowsPerPage, totalItems);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        p: { xs: 1, sm: 2 },
      }}
    >
      <Box sx={{ maxWidth: "100%", mx: "auto" }}>
        <Paper elevation={2} sx={{ borderRadius: 2, overflow: "hidden" }}>
          {/* Header */}
          <Card
            sx={{ bgcolor: "primary.main", color: "white", borderRadius: 0 }}
          >
            <CardContent sx={{ p: { xs: 1.5, sm: 2 } }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "space-between",
                  alignItems: { xs: "flex-start", sm: "center" },
                  gap: 2,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Typography variant="h6" fontWeight={600}>
                    Queries
                  </Typography>
                  <Tooltip title="Refresh">
                    <IconButton
                      color="inherit"
                      onClick={handleRefresh}
                      size="small"
                      disabled={isRefreshing}
                    >
                      <Refresh fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  {isRefreshing && (
                    <CircularProgress size={20} color="inherit" />
                  )}
                </Box>
                <FormControl size="small" sx={{ minWidth: 200 }}>
                  <InputLabel sx={{ color: "white" }}>
                    Filter by Domain
                  </InputLabel>
                  <Select
                    value={domain}
                    onChange={handleDomainChange}
                    label="Filter by Domain"
                    sx={{
                      color: "white",
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "rgba(255,255,255,0.3)",
                      },
                      "& .MuiSvgIcon-root": {
                        color: "white",
                      },
                    }}
                    IconComponent={FilterList}
                  >
                    <MenuItem value="">All Domains</MenuItem>
                    <MenuItem value="General">General</MenuItem>
                    <MenuItem value="Tech Support">Tech Support</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs
            value={tabIndex}
            onChange={handleTabChange}
            variant="fullWidth"
            sx={{
              "& .MuiTab-root": {
                minHeight: 48,
                py: 1,
              },
            }}
          >
            <Tab
              icon={<ChatBubbleOutline fontSize="small" />}
              iconPosition="start"
              label={
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  Pending
                  <StatusChip
                    label={tabIndex === 0 ? totalItems : ""}
                    size="small"
                    color="error"
                  />
                </Box>
              }
              sx={{
                fontWeight: 600,
                "&.Mui-selected": {
                  color: "error.main",
                  bgcolor: "error.50",
                },
              }}
            />
            <Tab
              icon={<DoneAll fontSize="small" />}
              iconPosition="start"
              label={
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  Resolved
                  <StatusChip
                    label={tabIndex === 1 ? totalItems : ""}
                    size="small"
                    color="success"
                  />
                </Box>
              }
              sx={{
                fontWeight: 600,
                "&.Mui-selected": {
                  color: "success.main",
                  bgcolor: "success.50",
                },
              }}
            />
          </Tabs>

          {/* Table */}
          <TableContainer
            sx={{ maxHeight: "calc(100vh - 280px)", overflow: "auto" }}
          >
            <Table stickyHeader size="small">
              <StyledTableHead>
                <TableRow>
                  <TableCell>#</TableCell>
                  <TableCell>
                    <Tooltip title="Sort by name">
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          cursor: "pointer",
                          "&:hover": { opacity: 0.8 },
                        }}
                        onClick={() => handleSort("userName")}
                      >
                        Name
                        <SortIcon field="userName" />
                      </Box>
                    </Tooltip>
                  </TableCell>
                  <TableCell>
                    <Tooltip title="Sort by email">
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          cursor: "pointer",
                          "&:hover": { opacity: 0.8 },
                        }}
                        onClick={() => handleSort("emailId")}
                      >
                        Email
                        <SortIcon field="emailId" />
                      </Box>
                    </Tooltip>
                  </TableCell>
                  <TableCell>
                    <Tooltip title="Sort by domain">
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          cursor: "pointer",
                          "&:hover": { opacity: 0.8 },
                        }}
                        onClick={() => handleSort("domain")}
                      >
                        Domain
                        <SortIcon field="domain" />
                      </Box>
                    </Tooltip>
                  </TableCell>
                  <TableCell>Question</TableCell>
                  {tabIndex === 0 ? (
                    <TableCell align="center">Actions</TableCell>
                  ) : (
                    <>
                      <TableCell>Resolved By</TableCell>
                      <TableCell>
                        <Tooltip title="Sort by date">
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              cursor: "pointer",
                              "&:hover": { opacity: 0.8 },
                            }}
                            onClick={() => handleSort("updatedAt")}
                          >
                            Date
                            <SortIcon field="updatedAt" />
                          </Box>
                        </Tooltip>
                      </TableCell>
                    </>
                  )}
                </TableRow>
              </StyledTableHead>
              <TableBody>
                {isLoading && page === 1 ? (
                  Array.from({ length: 5 }).map((_, index) => (
                    <TableRow key={`skeleton-${index}`}>
                      <TableCell>
                        <Skeleton variant="text" width={20} />
                      </TableCell>
                      <TableCell>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1 }}
                        >
                          <Skeleton variant="circular" width={32} height={32} />
                          <Skeleton variant="text" width={100} />
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Skeleton variant="text" width={150} />
                      </TableCell>
                      <TableCell>
                        <Skeleton variant="text" width={80} />
                      </TableCell>
                      <TableCell>
                        <Skeleton variant="text" width={200} />
                      </TableCell>
                      {tabIndex === 0 ? (
                        <TableCell>
                          <Skeleton
                            variant="rectangular"
                            width={120}
                            height={32}
                          />
                        </TableCell>
                      ) : (
                        <>
                          <TableCell>
                            <Skeleton variant="text" width={100} />
                          </TableCell>
                          <TableCell>
                            <Skeleton variant="text" width={120} />
                          </TableCell>
                        </>
                      )}
                    </TableRow>
                  ))
                ) : error ? (
                  <TableRow>
                    <TableCell
                      colSpan={tabIndex === 0 ? 6 : 8}
                      align="center"
                      sx={{ py: 8 }}
                    >
                      <Stack alignItems="center" spacing={2}>
                        <ErrorIcon color="error" sx={{ fontSize: 48 }} />
                        <Typography variant="h6" color="error" fontWeight={600}>
                          Error loading data
                        </Typography>
                        <Button
                          variant="outlined"
                          color="error"
                          startIcon={<Refresh />}
                          onClick={handleRefresh}
                        >
                          Retry
                        </Button>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ) : userQuery.length > 0 ? (
                  userQuery.map((row, idx) => (
                    <StyledTableRow key={row.id}>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {startItem + idx}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1 }}
                        >
                          <Avatar
                            sx={{
                              width: 32,
                              height: 32,
                              bgcolor: "primary.main",
                              fontSize: "0.875rem",
                              fontWeight: 600,
                            }}
                          >
                            {row.userName?.charAt(0)?.toUpperCase() || "?"}
                          </Avatar>
                          <Typography variant="body2" fontWeight={500}>
                            {row.userName || "N/A"}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Button
                          href={`mailto:${row.emailId}`}
                          startIcon={<Email fontSize="small" />}
                          variant="text"
                          size="small"
                          sx={{ textTransform: "none" }}
                        >
                          {row.emailId}
                        </Button>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={row.domain || "N/A"}
                          color={
                            row.domain === "Tech Support"
                              ? "secondary"
                              : "default"
                          }
                          variant="outlined"
                          size="small"
                          onClick={() => {}}
                        />
                      </TableCell>
                      <TableCell sx={{ maxWidth: 300 }}>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            lineHeight: 1.5,
                          }}
                        >
                          {row.message}
                        </Typography>
                      </TableCell>
                      {tabIndex === 0 ? (
                        <TableCell>
                          <Stack
                            direction="row"
                            spacing={1}
                            justifyContent="center"
                          >
                            <Tooltip title="Reply via email">
                              <Button
                                href={`mailto:${
                                  row.emailId
                                }?subject=Re: ${encodeURIComponent(
                                  row.message
                                )}`}
                                variant="contained"
                                size="small"
                                startIcon={<Email fontSize="small" />}
                                sx={{ textTransform: "none" }}
                              >
                                {isMobile ? "" : "Reply"}
                              </Button>
                            </Tooltip>
                            <Tooltip title="Mark as resolved">
                              <Button
                                onClick={() => handleResolveQuery(row.id)}
                                variant="contained"
                                color="success"
                                size="small"
                                startIcon={<CheckCircle fontSize="small" />}
                                sx={{ textTransform: "none" }}
                              >
                                {isMobile ? "" : "Resolve"}
                              </Button>
                            </Tooltip>
                          </Stack>
                        </TableCell>
                      ) : (
                        <>
                          <TableCell>
                            <Typography variant="body2" fontWeight={500}>
                              {row.resolvedBy || "N/A"}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" color="text.secondary">
                              {row.updatedAt
                                ? new Date(row.updatedAt).toLocaleString()
                                : "N/A"}
                            </Typography>
                          </TableCell>
                        </>
                      )}
                    </StyledTableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={tabIndex === 0 ? 6 : 8}
                      align="center"
                      sx={{ py: 8 }}
                    >
                      <Stack alignItems="center" spacing={2}>
                        <SentimentDissatisfied
                          sx={{ fontSize: 48, color: "grey.400" }}
                        />
                        <Typography
                          variant="h6"
                          color="text.secondary"
                          fontWeight={600}
                        >
                          No {tabIndex === 0 ? "pending" : "resolved"} queries
                          found
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {domain
                            ? `Try changing your domain filter`
                            : "Check back later for new queries"}
                        </Typography>
                      </Stack>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Pagination */}
          {totalItems > 0 && (
            <Box
              sx={{
                p: 2,
                borderTop: 1,
                borderColor: "divider",
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                justifyContent: "space-between",
                alignItems: "center",
                gap: 2,
              }}
            >
              <Typography variant="body2" color="text.secondary">
                Showing {startItem}-{endItem} of {totalItems} items
              </Typography>
              <Pagination
                count={totalPages}
                page={page}
                onChange={handlePageChange}
                color="primary"
                variant="outlined"
                size={isMobile ? "small" : "medium"}
                showFirstButton={!isMobile}
                showLastButton={!isMobile}
              />
            </Box>
          )}
        </Paper>
      </Box>
    </Box>
  );
}

export default AdminSupport;
