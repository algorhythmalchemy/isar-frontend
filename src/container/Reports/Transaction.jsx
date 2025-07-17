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
  Chip,
  CircularProgress,
  TablePagination,
  TextField,
  InputAdornment,
  IconButton,
  Tooltip,
  Menu,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Switch,
  Avatar,
  useTheme,
  useMediaQuery,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TableSortLabel,
  Badge,
  Zoom,
  Fade,
} from "@mui/material";
import {
  Search as SearchIcon,
  FilterList as FilterListIcon,
  Refresh as RefreshIcon,
  ViewColumn as ViewColumnIcon,
  MoreVert as MoreVertIcon,
  Close as CloseIcon,
  Info as InfoIcon,
} from "@mui/icons-material";
import {
  getInstituteStatusList,
  getInstituteIRBAReport,
  PreviewFilePdf,
} from "@/lib/axiosApiServices";
import { visuallyHidden } from "@mui/utils";

const TransactionReport = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [institutes, setInstitutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const [columnAnchorEl, setColumnAnchorEl] = useState(null);
  const [selectedStatuses, setSelectedStatuses] = useState([]);
  const [dense, setDense] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("nameOfInstitute");
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState(null);
  const [visibleColumns, setVisibleColumns] = useState({
    id: true,
    name: true,
    type: true,
    aisheId: true,
    trackingId: true,
    email: true,
    mobile: true,
    status: true,
  });

  // Available status options
  const statusOptions = [
    "accepted",
    "rejected",
    "clarification_required",
    "clarification_created",
    "new",
    "saved",
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getInstituteStatusList();
        if (data) {
          setInstitutes(data);
        } else {
          setError("No data received");
        }
      } catch (err) {
        setError(err.message || "Failed to fetch institute data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleViewReport = async () => {
    if (!selectedRow?.instituteId) return;

    try {
      setReportLoading(true);
      setReportError(null);

      const reportData = await getInstituteIRBAReport(selectedRow.instituteId);

      try {
        const result = await PreviewFilePdf(reportData.data);
        if (result instanceof Blob) {
          const blobUrl = URL.createObjectURL(result);
          window.open(blobUrl, "_blank", "noopener,noreferrer");
        } else {
          alert("File not available for preview.");
        }
      } catch (err) {
        console.error("Error previewing file:", err);
      }
    } catch (err) {
      setReportError(err.message || "Failed to fetch report");
    } finally {
      setReportLoading(false);
    }
  };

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

  const handleFilterClick = (event) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleColumnClick = (event) => {
    setColumnAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setFilterAnchorEl(null);
    setColumnAnchorEl(null);
  };

  const handleStatusFilterChange = (status) => {
    setSelectedStatuses((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status]
    );
    setPage(0);
  };

  const handleColumnVisibilityChange = (column) => {
    setVisibleColumns((prev) => ({
      ...prev,
      [column]: !prev[column],
    }));
  };

  const handleResetFilters = () => {
    setSelectedStatuses([]);
    setSearchTerm("");
    setPage(0);
    handleMenuClose();
  };

  const handleDenseChange = () => {
    setDense(!dense);
  };

  const handleRowClick = (institute) => {
    setSelectedRow(institute);
    setDetailDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDetailDialogOpen(false);
  };

  const handleRefresh = () => {
    // Implement refresh logic here
    window.location.reload(); // or fetch data again
  };

  const handleExport = () => {
    // Implement export logic here
    console.log("Exporting data...");
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "accepted":
        return "success";
      case "rejected":
        return "error";
      case "clarification_required":
      case "clarification_created":
        return "warning";
      case "new":
        return "info";
      case "saved":
        return "primary";
      default:
        return "default";
    }
  };

  const formatStatus = (status) => {
    return status
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const filteredInstitutes = institutes.filter((institute) => {
    const matchesSearch =
      institute.nameOfInstitute
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      institute.mhrdAisheId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      institute.institutionEmailId
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesStatus =
      selectedStatuses.length === 0 ||
      selectedStatuses.includes(institute.status);

    return matchesSearch && matchesStatus;
  });

  const sortedInstitutes = stableSort(
    filteredInstitutes,
    getComparator(order, orderBy)
  );

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography color="error">{error}</Typography>
        <Button
          variant="outlined"
          color="primary"
          onClick={() => window.location.reload()}
          sx={{ mt: 2 }}
        >
          Retry
        </Button>
      </Box>
    );
  }

  return (
    <Paper
      sx={{ width: "100%", overflow: "hidden", borderRadius: 2, boxShadow: 3 }}
    >
      <Box
        sx={{
          p: 2,
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          justifyContent: "space-between",
          alignItems: isMobile ? "flex-start" : "center",
          gap: isMobile ? 2 : 0,
          backgroundColor: theme.palette.background.paper,
        }}
      >
        <TextField
          variant="outlined"
          size="small"
          placeholder="Search institutes..."
          value={searchTerm}
          onChange={handleSearch}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            endAdornment: searchTerm && (
              <InputAdornment position="end">
                <IconButton size="small" onClick={() => setSearchTerm("")}>
                  <CloseIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{ width: isMobile ? "100%" : 300 }}
        />

        <Box sx={{ display: "flex", gap: 1 }}>
          <Tooltip title="Filter">
            <IconButton
              onClick={handleFilterClick}
              color={selectedStatuses.length > 0 ? "primary" : "default"}
            >
              <Badge badgeContent={selectedStatuses.length} color="primary">
                <FilterListIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          <Tooltip title="Columns">
            <IconButton onClick={handleColumnClick}>
              <ViewColumnIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title="Refresh">
            <IconButton onClick={handleRefresh}>
              <RefreshIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title="Dense padding">
            <FormControlLabel
              control={
                <Switch
                  checked={dense}
                  onChange={handleDenseChange}
                  size="small"
                />
              }
              label="Dense"
              labelPlacement="start"
              sx={{ ml: 1, mr: 0 }}
            />
          </Tooltip>
        </Box>
      </Box>

      {/* Filter Menu */}
      <Menu
        anchorEl={filterAnchorEl}
        open={Boolean(filterAnchorEl)}
        onClose={handleMenuClose}
        TransitionComponent={Fade}
      >
        <MenuItem disabled>
          <Typography variant="subtitle2">Filter by Status</Typography>
        </MenuItem>
        {statusOptions.map((status) => (
          <MenuItem key={status}>
            <Checkbox
              checked={selectedStatuses.includes(status)}
              onChange={() => handleStatusFilterChange(status)}
              color="primary"
              size="small"
            />
            <Chip
              label={formatStatus(status)}
              size="small"
              color={getStatusColor(status)}
              variant="outlined"
              sx={{ ml: 1 }}
            />
          </MenuItem>
        ))}
        <MenuItem>
          <Button
            variant="text"
            color="primary"
            size="small"
            onClick={handleResetFilters}
            fullWidth
          >
            Reset Filters
          </Button>
        </MenuItem>
      </Menu>

      {/* Column Visibility Menu */}
      <Menu
        anchorEl={columnAnchorEl}
        open={Boolean(columnAnchorEl)}
        onClose={handleMenuClose}
        TransitionComponent={Fade}
      >
        <MenuItem disabled>
          <Typography variant="subtitle2">Visible Columns</Typography>
        </MenuItem>
        {Object.entries(visibleColumns).map(([key, visible]) => (
          <MenuItem key={key}>
            <Checkbox
              checked={visible}
              onChange={() => handleColumnVisibilityChange(key)}
              color="primary"
              size="small"
            />
            <Typography variant="body2">
              {key === "id"
                ? "Institute ID"
                : key
                    .split(/(?=[A-Z])/)
                    .join(" ")
                    .replace(/\b\w/g, (l) => l.toUpperCase())}
            </Typography>
          </MenuItem>
        ))}
      </Menu>

      <TableContainer sx={{ maxHeight: 600 }}>
        <Table
          stickyHeader
          aria-label="institute status table"
          size={dense ? "small" : "medium"}
        >
          <TableHead>
            <TableRow sx={{ backgroundColor: theme.palette.primary.dark }}>
              {visibleColumns.name && (
                <TableCell
                  sortDirection={orderBy === "nameOfInstitute" ? order : false}
                >
                  <TableSortLabel
                    active={orderBy === "nameOfInstitute"}
                    direction={orderBy === "nameOfInstitute" ? order : "asc"}
                    onClick={() => handleRequestSort("nameOfInstitute")}
                  >
                    Institute Name
                    {orderBy === "nameOfInstitute" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
              {visibleColumns.type && <TableCell>Type</TableCell>}
              {visibleColumns.aisheId && (
                <TableCell
                  sortDirection={orderBy === "mhrdAisheId" ? order : false}
                >
                  <TableSortLabel
                    active={orderBy === "mhrdAisheId"}
                    direction={orderBy === "mhrdAisheId" ? order : "asc"}
                    onClick={() => handleRequestSort("mhrdAisheId")}
                  >
                    AISHE ID
                    {orderBy === "mhrdAisheId" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
              {visibleColumns.trackingId && <TableCell>Tracking ID</TableCell>}
              {visibleColumns.email && <TableCell>Email</TableCell>}
              {visibleColumns.mobile && <TableCell>Mobile</TableCell>}
              {visibleColumns.status && (
                <TableCell sortDirection={orderBy === "status" ? order : false}>
                  <TableSortLabel
                    active={orderBy === "status"}
                    direction={orderBy === "status" ? order : "asc"}
                    onClick={() => handleRequestSort("status")}
                  >
                    Status
                    {orderBy === "status" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedInstitutes.length > 0 ? (
              sortedInstitutes
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((institute, index) => (
                  <TableRow
                    key={index}
                    hover
                    onClick={() => handleRowClick(institute)}
                    sx={{
                      cursor: "pointer",
                      "&:last-child td, &:last-child th": { border: 0 },
                    }}
                  >
                    {visibleColumns.name && (
                      <TableCell>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1 }}
                        >
                          <Avatar
                            sx={{
                              width: 32,
                              height: 32,
                              bgcolor: theme.palette.primary.main,
                            }}
                          >
                            {institute.nameOfInstitute?.charAt(0) || "N"}
                          </Avatar>
                          <Typography variant="body2" fontWeight="medium">
                            {institute.nameOfInstitute || "N/A"}
                          </Typography>
                        </Box>
                      </TableCell>
                    )}
                    {visibleColumns.type && (
                      <TableCell>
                        <Chip
                          label={institute.institutionType || "N/A"}
                          size="small"
                          color={
                            institute.institutionType === "University"
                              ? "primary"
                              : "secondary"
                          }
                        />
                      </TableCell>
                    )}
                    {visibleColumns.aisheId && (
                      <TableCell>{institute.mhrdAisheId || "N/A"}</TableCell>
                    )}
                    {visibleColumns.trackingId && (
                      <TableCell>
                        {institute.instituteTrackingId || "N/A"}
                      </TableCell>
                    )}
                    {visibleColumns.email && (
                      <TableCell>
                        {institute.institutionEmailId || "N/A"}
                      </TableCell>
                    )}
                    {visibleColumns.mobile && (
                      <TableCell>{institute.mobileNo || "N/A"}</TableCell>
                    )}
                    {visibleColumns.status && (
                      // <TableCell>
                      //   <Chip
                      //     label={formatStatus(institute.status)}
                      //     size="small"
                      //     color={getStatusColor(institute.status)}
                      //     variant="outlined"
                      //   />
                      // </TableCell>

                      <TableCell>
                        {/* <Badge
                          badgeContent={formatStatus(institute.status)}
                          color={getStatusColor(institute.status)}
                        /> */}
                        <Typography
                          variant="body2"
                          sx={{
                            padding: "2px 8px",
                            borderColor: getStatusColor(institute.status),
                            borderRadius: "16px",
                            display: "inline-block",
                            color: getStatusColor(institute.status),
                            boxShadow: "0 1px 3px rgba(0,0,0,0.15)",
                            fontWeight: 600,
                          }}
                        >
                          {formatStatus(institute.status)}
                        </Typography>
                      </TableCell>
                    )}
                    <TableCell>
                      <IconButton size="small">
                        <MoreVertIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={Object.keys(visibleColumns).length + 1}
                  align="center"
                  sx={{ py: 4 }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <InfoIcon color="disabled" fontSize="large" />
                    <Typography variant="body1" color="textSecondary">
                      No institutes found
                    </Typography>
                    {selectedStatuses.length > 0 || searchTerm ? (
                      <Button
                        variant="text"
                        color="primary"
                        size="small"
                        onClick={handleResetFilters}
                      >
                        Clear filters
                      </Button>
                    ) : null}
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
        count={sortedInstitutes.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        sx={{ borderTop: `1px solid ${theme.palette.divider}` }}
      />

      {/* Detail Dialog */}
      <Dialog
        open={detailDialogOpen}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
        TransitionComponent={Zoom}
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="h6">Institute Details</Typography>
          <IconButton onClick={handleCloseDialog}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {selectedRow && (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}
              >
                <Avatar
                  sx={{
                    width: 64,
                    height: 64,
                    bgcolor: theme.palette.primary.main,
                  }}
                >
                  {selectedRow.nameOfInstitute?.charAt(0) || "N"}
                </Avatar>
                <Box>
                  <Typography variant="h6">
                    {selectedRow.nameOfInstitute || "N/A"}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {selectedRow.institutionType || "N/A"} •{" "}
                    {selectedRow.mhrdAisheId || "N/A"}
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                  gap: 2,
                }}
              >
                <DetailItem
                  label="Tracking ID"
                  value={selectedRow.instituteTrackingId}
                />
                <DetailItem
                  label="Email"
                  value={selectedRow.institutionEmailId}
                />
                <DetailItem label="Mobile" value={selectedRow.mobileNo} />
                <DetailItem label="Status" value={selectedRow.status} />
              </Box>
            </Box>
          )}
        </DialogContent>

        {/* <DialogActions>
          <Button onClick={handleCloseDialog}>Close</Button>
          {selectedRow?.status !== "accepted" ? (
            <Tooltip title="Report only available for accepted institutes">
              <span>
                <Button variant="contained" color="primary" disabled>
                  VIEW REPORT
                </Button>
              </span>
            </Tooltip>
          ) : (
            <Button variant="contained" color="primary">
              VIEW REPORT
            </Button>
          )}
        </DialogActions> */}

        <DialogActions>
          <Button onClick={handleCloseDialog}>Close</Button>
          {selectedRow?.status !== "accepted" ? (
            <Tooltip title="Report only available for accepted institutes">
              <span>
                <Button variant="contained" color="primary" disabled>
                  VIEW REPORT
                </Button>
              </span>
            </Tooltip>
          ) : (
            <Button
              variant="contained"
              color="primary"
              onClick={handleViewReport}
              disabled={reportLoading}
            >
              {reportLoading ? (
                <>
                  <CircularProgress size={24} color="inherit" />
                  <Box component="span" sx={{ ml: 1 }}>
                    Loading...
                  </Box>
                </>
              ) : (
                "VIEW REPORT"
              )}
            </Button>
          )}
          {reportError && (
            <Typography color="error" variant="body2" sx={{ ml: 2 }}>
              {reportError}
            </Typography>
          )}
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

const DetailItem = ({ label, value, children }) => (
  <Box>
    <Typography variant="caption" color="textSecondary">
      {label}
    </Typography>
    {children || <Typography variant="body1">{value || "N/A"}</Typography>}
  </Box>
);

export default TransactionReport;
