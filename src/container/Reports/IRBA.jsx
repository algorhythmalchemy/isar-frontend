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
  TableSortLabel,
  Badge,
  Fade,
  Button,
} from "@mui/material";
import {
  Search as SearchIcon,
  FilterList as FilterListIcon,
  Refresh as RefreshIcon,
  ViewColumn as ViewColumnIcon,
  Close as CloseIcon,
  Info as InfoIcon,
  PictureAsPdf as PdfIcon,
  Receipt as ReceiptIcon,
  Block as RejectedIcon,
  NewReleases as NewIcon,
  Save as SavedIcon,
} from "@mui/icons-material";
import {
  getInstituteStatusList,
  getInstituteIRBAReport,
  PreviewFilePdf,
  getPaymentDetailsMediaId,
} from "@/lib/axiosApiServices";
import { visuallyHidden } from "@mui/utils";

const IRBAReport = () => {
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
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("nameOfInstitute");
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState(null);
  const [visibleColumns, setVisibleColumns] = useState({
    name: true,
    type: true,
    subCategory: true,
    instituteDiscipline: true,
    aisheId: true,
    trackingId: true,
    email: true,
    mobile: true,
    status: true,
  });

  // Available status options
  const statusOptions = [
    "new",
    "saved",
    "paid",
    "assigned",
    "under_review",
    "accepted",
    "rejected",
    "clarification_created",
    "clarification_required",
    "clarification_submitted",
    "clarification_under_review",
    "clarification_closed",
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

  const handleViewReport = async (instituteId) => {
    if (!instituteId) return;

    try {
      setReportLoading(true);
      setReportError(null);

      const reportData = await getInstituteIRBAReport(instituteId);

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

  // const handleViewReceipt = async (instituteId) => {
  //   console.log("Viewing receipt for institute:", instituteId);
  //   if (!instituteId) return;

  //   try {
  //     setReportLoading(true);
  //     setReportError(null);
  //     const reportData = await getPaymentDetailsMediaId(instituteId);
  //     console.log("PaymentDetailsMediaId >> " + reportData);
  //     try {
  //       const result = await PreviewFilePdf(reportData);
  //       if (result instanceof Blob) {
  //         const blobUrl = URL.createObjectURL(result);
  //         window.open(blobUrl, "_blank", "noopener,noreferrer");
  //       } else {
  //         alert("File not available for preview.");
  //       }
  //     } catch (err) {
  //       console.error("Error previewing file:", err);
  //     }
  //   } catch (err) {
  //     setReportError(err.message || "Failed to fetch report");
  //   } finally {
  //     setReportLoading(false);
  //   }
  // };

  const handleViewReceipt = async (instituteId) => {
    console.log("Viewing receipt for institute:", instituteId);
    if (!instituteId) return;

    try {
      setReportLoading(true);
      setReportError(null);

      // Show loading for payment details fetch
      const reportData = await getPaymentDetailsMediaId(instituteId);
      console.log("PaymentDetailsMediaId >> " + reportData);

      try {
        // Show loading for PDF preview
        const result = await PreviewFilePdf(reportData);
        if (result instanceof Blob) {
          const blobUrl = URL.createObjectURL(result);
          window.open(blobUrl, "_blank", "noopener,noreferrer");
        } else {
          alert("File not available for preview.");
        }
      } catch (err) {
        console.error("Error previewing file:", err);
        setReportError("Failed to preview receipt file");
      }
    } catch (err) {
      console.error("Error fetching payment details:", err);
      setReportError(err.message || "Failed to fetch receipt");
    } finally {
      setReportLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "new":
        return <NewIcon fontSize="small" color="info" />;
      case "saved":
        return <SavedIcon fontSize="small" color="primary" />;
      case "rejected":
        return <RejectedIcon fontSize="small" color="error" />;
      default:
        return null;
    }
  };

  const getStatusTooltip = (status) => {
    switch (status) {
      case "new":
        return "New Submission";
      case "saved":
        return "Saved Draft";
      case "rejected":
        return "Rejected";
      default:
        return "";
    }
  };

  // const handleStatusAction = (instituteId, status) => {
  //   if (status === "accepted") {
  //     handleViewReport(instituteId);
  //   } else if (
  //     [
  //       "paid",
  //       "assigned",
  //       "under_review",
  //       "clarification_created",
  //       "clarification_required",
  //       "clarification_submitted",
  //       "clarification_under_review",
  //       "clarification_closed",
  //     ].includes(status)
  //   ) {
  //     handleViewReceipt(instituteId);
  //   }
  // };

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

  const handleRefresh = () => {
    window.location.reload();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "accepted":
      case "paid":
      case "clarification_closed":
        return "success";
      case "rejected":
        return "error";
      case "clarification_required":
      case "clarification_created":
      case "clarification_submitted":
      case "clarification_under_review":
      case "under_review":
        return "warning";
      case "new":
        return "info";
      case "saved":
      case "assigned":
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
              sx={{ ml: 1, pointerEvents: "none" }}
              onClick={() => {}}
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
              {key === "name"
                ? "Institute Name"
                : key === "aisheId"
                ? "AISHE ID"
                : key === "trackingId"
                ? "Tracking ID"
                : key === "email"
                ? "Email"
                : key === "mobile"
                ? "Mobile"
                : key === "status"
                ? "Status"
                : key === "type"
                ? "Type"
                : key === "subCategory"
                ? "SubCategory"
                : key === "instituteDiscipline"
                ? "Institute Discipline"
                : key}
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
              {visibleColumns.type && (
                <TableCell
                  sortDirection={orderBy === "institutionType" ? order : false}
                >
                  <TableSortLabel
                    active={orderBy === "institutionType"}
                    direction={orderBy === "institutionType" ? order : "asc"}
                    onClick={() => handleRequestSort("institutionType")}
                  >
                    Type
                    {orderBy === "institutionType" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
              {visibleColumns.subCategory && (
                <TableCell
                  sortDirection={orderBy === "subCategory" ? order : false}
                >
                  <TableSortLabel
                    active={orderBy === "subCategory"}
                    direction={orderBy === "subCategory" ? order : "asc"}
                    onClick={() => handleRequestSort("subCategory")}
                  >
                    Sub Category
                    {orderBy === "subCategory" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
              {visibleColumns.instituteDiscipline && (
                <TableCell
                  sortDirection={
                    orderBy === "instituteDiscipline" ? order : false
                  }
                >
                  <TableSortLabel
                    active={orderBy === "instituteDiscipline"}
                    direction={
                      orderBy === "instituteDiscipline" ? order : "asc"
                    }
                    onClick={() => handleRequestSort("instituteDiscipline")}
                  >
                    Institute Discipline
                    {orderBy === "instituteDiscipline" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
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
              {visibleColumns.trackingId && (
                <TableCell
                  sortDirection={
                    orderBy === "instituteTrackingId" ? order : false
                  }
                >
                  <TableSortLabel
                    active={orderBy === "instituteTrackingId"}
                    direction={
                      orderBy === "instituteTrackingId" ? order : "asc"
                    }
                    onClick={() => handleRequestSort("instituteTrackingId")}
                  >
                    Tracking ID
                    {orderBy === "instituteTrackingId" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
              {visibleColumns.email && (
                <TableCell
                  sortDirection={
                    orderBy === "institutionEmailId" ? order : false
                  }
                >
                  <TableSortLabel
                    active={orderBy === "institutionEmailId"}
                    direction={orderBy === "institutionEmailId" ? order : "asc"}
                    onClick={() => handleRequestSort("institutionEmailId")}
                  >
                    Email
                    {orderBy === "institutionEmailId" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
              {visibleColumns.mobile && (
                <TableCell
                  sortDirection={orderBy === "mobileNo" ? order : false}
                >
                  <TableSortLabel
                    active={orderBy === "mobileNo"}
                    direction={orderBy === "mobileNo" ? order : "asc"}
                    onClick={() => handleRequestSort("mobileNo")}
                  >
                    Mobile
                    {orderBy === "mobileNo" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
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
                    sx={{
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
                          onClick={() => {}}
                        />
                      </TableCell>
                    )}
                    {visibleColumns.subCategory && (
                      <TableCell>{institute.subCategory || "N/A"}</TableCell>
                    )}
                    {visibleColumns.instituteDiscipline && (
                      <TableCell>
                        {institute.instituteDiscipline || "N/A"}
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
                      <TableCell>
                        <Chip
                          label={formatStatus(institute.status) || "N/A"}
                          size="small"
                          color={getStatusColor(institute.status)}
                          onClick={() => {}}
                        />
                      </TableCell>
                    )}
                    <TableCell>
                      <Box sx={{ display: "flex", gap: 1 }}>
                        {/* For accepted status - show both receipt and report icons */}
                        {institute.status === "accepted" && (
                          <>
                            {/* <Tooltip title="View Payment Receipt">
                              <IconButton
                                size="small"
                                onClick={() =>
                                  handleViewReceipt(institute.instituteId)
                                }
                                color="primary"
                              >
                                <ReceiptIcon fontSize="small" color="primary" />
                              </IconButton>
                            </Tooltip> */}

                            <Tooltip title="View Payment Receipt">
                              <IconButton
                                size="small"
                                onClick={() =>
                                  handleViewReceipt(institute.instituteId)
                                }
                                color="primary"
                                disabled={reportLoading}
                              >
                                {reportLoading ? (
                                  <CircularProgress size={20} color="inherit" />
                                ) : (
                                  <ReceiptIcon
                                    fontSize="small"
                                    color="primary"
                                  />
                                )}
                              </IconButton>
                            </Tooltip>
                            {/* <Tooltip title="View IRBA Report">
                              <IconButton
                                size="small"
                                onClick={() =>
                                  handleViewReport(institute.instituteId)
                                }
                                color="success"
                                disabled={reportLoading}
                              >
                                <PdfIcon fontSize="small" color="success" />
                              </IconButton>
                            </Tooltip> */}

                            <Tooltip title="View IRBA Report">
                              <IconButton
                                size="small"
                                onClick={() =>
                                  handleViewReport(institute.instituteId)
                                }
                                color="success"
                                disabled={reportLoading}
                              >
                                {reportLoading ? (
                                  <CircularProgress size={20} color="inherit" />
                                ) : (
                                  <PdfIcon fontSize="small" color="success" />
                                )}
                              </IconButton>
                            </Tooltip>
                          </>
                        )}

                        {/* For payment-related statuses - show only receipt icon */}
                        {[
                          "paid",
                          "assigned",
                          "under_review",
                          "clarification_created",
                          "clarification_required",
                          "clarification_submitted",
                          "clarification_under_review",
                          "clarification_closed",
                        ].includes(institute.status) && (
                          <Tooltip title="View Payment Receipt">
                            <IconButton
                              size="small"
                              onClick={() =>
                                handleViewReceipt(institute.instituteId)
                              }
                              color="primary"
                            >
                              <ReceiptIcon fontSize="small" color="primary" />
                            </IconButton>
                          </Tooltip>
                        )}

                        {/* For new, saved, rejected - show only status icon */}
                        {["new", "saved", "rejected"].includes(
                          institute.status
                        ) && (
                          <Tooltip title={getStatusTooltip(institute.status)}>
                            <IconButton
                              size="small"
                              color={
                                institute.status === "rejected"
                                  ? "error"
                                  : institute.status === "new"
                                  ? "info"
                                  : "primary"
                              }
                              disabled
                            >
                              {getStatusIcon(institute.status)}
                            </IconButton>
                          </Tooltip>
                        )}
                      </Box>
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
    </Paper>
  );
};

export default IRBAReport;
