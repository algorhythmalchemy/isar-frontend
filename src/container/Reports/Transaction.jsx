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
  getAllPaymentDetails,
  generateExtPaymentPdf,
  PreviewFilePdf,
} from "@/lib/axiosApiServices";
import { visuallyHidden } from "@mui/utils";
import { useTranslation } from "react-i18next";

const TransactionReport = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [payments, setPayments] = useState([]);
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
  const [orderBy, setOrderBy] = useState("heiId");
  const [loadingStates, setLoadingStates] = useState({});
  const [errorStates, setErrorStates] = useState({});
  const columnLabels = {
    orderId: t("orderId"),
    heiId: t("heiId"),
    serviceId: t("serviceId"),
    amount: t("amount"),
    date: t("date"),
    transactionId: t("transactionId"),
    paymentMode: t("paymentMode"),
    status: t("Status"),
  };
  const [visibleColumns, setVisibleColumns] = useState({
    orderId: true,
    heiId: true,
    serviceId: true,
    amount: true,
    date: true,
    transactionId: true,
    paymentMode: true,
    status: true,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await getAllPaymentDetails();
        if (response?.data) {
          setPayments(response.data);
        } else {
          setError("No payment data received");
        }
      } catch (err) {
        setError(err.message || "Failed to fetch payment data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleViewReceipt = async (orderId, instituteId) => {
    if (!instituteId) return;

    try {
      // Set loading state for this specific receipt
      setLoadingStates((prev) => ({
        ...prev,
        [instituteId]: { receipt: true },
      }));
      setErrorStates((prev) => ({ ...prev, [instituteId]: { receipt: null } }));

      // Show loading immediately
      const reportData = await generateExtPaymentPdf(orderId, instituteId);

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
        setErrorStates((prev) => ({
          ...prev,
          [instituteId]: { receipt: "Failed to preview receipt" },
        }));
      }
    } catch (err) {
      console.error("Error generating receipt:", err);
      setErrorStates((prev) => ({
        ...prev,
        [instituteId]: { receipt: err.message || "Failed to fetch receipt" },
      }));
    } finally {
      // Clear loading state when done
      setLoadingStates((prev) => ({
        ...prev,
        [instituteId]: { receipt: false },
      }));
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

  const handleRefresh = () => {
    window.location.reload();
  };

  // Available status options
  const statusOptions = [
    "Success",
    "Pending",
    "PROCESSING",
    "AWAITING_PAYMENT",
    "UNDER_REVIEW",
    "PAYMENT_DECLINED_S",
    "PAYMENT_DECLINED_A",
    "REJECTED",
    "FAILED",
    "EXPIRED",
    "REFUNDED",
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Success":
        return "success";
      case "Pending":
      case "PROCESSING":
      case "AWAITING_PAYMENT":
      case "UNDER_REVIEW":
        return "warning";
      case "PAYMENT_DECLINED_S":
      case "PAYMENT_DECLINED_A":
      case "REJECTED":
      case "FAILED":
      case "EXPIRED":
        return "error";
      case "REFUNDED":
        return "primary";
      default:
        return "default";
    }
  };

  const filteredPayments = payments.filter((payment) => {
    const matchesSearch =
      payment.heiId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.transactionId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.serviceId?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      selectedStatuses.length === 0 ||
      selectedStatuses.includes(payment.transactionStatus);

    return matchesSearch && matchesStatus;
  });

  const sortedPayments = stableSort(
    filteredPayments,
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
          placeholder={t("Search payments")}
          value={searchTerm}
          onChange={handleSearch}
          slotProps={{
            input: {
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
            },
          }}
          sx={{ width: isMobile ? "100%" : 300 }}
        />

        <Box sx={{ display: "flex", gap: 1 }}>
          <Tooltip title={t("Filter")}>
            <IconButton
              onClick={handleFilterClick}
              color={selectedStatuses.length > 0 ? "primary" : "default"}
            >
              <Badge badgeContent={selectedStatuses.length} color="primary">
                <FilterListIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          <Tooltip title={t("Columns")}>
            <IconButton onClick={handleColumnClick}>
              <ViewColumnIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title={t("Refresh")}>
            <IconButton onClick={handleRefresh}>
              <RefreshIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title={t("Dense padding")}>
            <FormControlLabel
              control={
                <Switch
                  checked={dense}
                  onChange={handleDenseChange}
                  size="small"
                />
              }
              label={t("Dense")}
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
          <Typography variant="subtitle2">{t("Filter by Status")}</Typography>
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
              label={t(status)}
              size="small"
              color={getStatusColor(status.toUpperCase)}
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
            {t("Reset Filters")}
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
          <Typography variant="subtitle2">{t("Visible Columns")}</Typography>
        </MenuItem>
        {Object.entries(visibleColumns).map(([key, visible]) => (
          <MenuItem key={key}>
            <Checkbox
              checked={visible}
              onChange={() => handleColumnVisibilityChange(key)}
              color="primary"
              size="small"
            />
            {/* <Typography variant="body2">
              {key === "orderId"
                ? "Order ID"
                : key === "heiId"
                ? "Institution"
                : key === "serviceId"
                ? "Service"
                : key === "amount"
                ? "Amount"
                : key === "date"
                ? "Date"
                : key === "transactionId"
                ? "Transaction ID"
                : key === "paymentMode"
                ? "Payment Mode"
                : key === "status"
                ? "Status"
                : key}
            </Typography> */}
            <Typography variant="body2">{columnLabels[key] || key}</Typography>
          </MenuItem>
        ))}
      </Menu>

      <TableContainer sx={{ maxHeight: 600 }}>
        <Table
          stickyHeader
          aria-label="payment details table"
          size={dense ? "small" : "medium"}
        >
          <TableHead>
            <TableRow sx={{ backgroundColor: theme.palette.primary.dark }}>
              {visibleColumns.orderId && (
                <TableCell
                  sortDirection={orderBy === "orderId" ? order : false}
                >
                  <TableSortLabel
                    active={orderBy === "orderId"}
                    direction={orderBy === "orderId" ? order : "asc"}
                    onClick={() => handleRequestSort("orderId")}
                  >
                    {t("Order ID")}
                    {orderBy === "orderId" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
              {visibleColumns.heiId && (
                <TableCell sortDirection={orderBy === "heiId" ? order : false}>
                  <TableSortLabel
                    active={orderBy === "heiId"}
                    direction={orderBy === "heiId" ? order : "asc"}
                    onClick={() => handleRequestSort("heiId")}
                  >
                    {t("Institution")}
                    {orderBy === "heiId" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
              {visibleColumns.serviceId && (
                <TableCell
                  sortDirection={orderBy === "serviceId" ? order : false}
                >
                  <TableSortLabel
                    active={orderBy === "serviceId"}
                    direction={orderBy === "serviceId" ? order : "asc"}
                    onClick={() => handleRequestSort("serviceId")}
                  >
                    {t("Service")}
                    {orderBy === "serviceId" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
              {visibleColumns.amount && (
                <TableCell
                  sortDirection={
                    orderBy === "transactionAmount" ? order : false
                  }
                >
                  <TableSortLabel
                    active={orderBy === "transactionAmount"}
                    direction={orderBy === "transactionAmount" ? order : "asc"}
                    onClick={() => handleRequestSort("transactionAmount")}
                  >
                    {t("Amount")}
                    {orderBy === "transactionAmount" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
              {visibleColumns.date && (
                <TableCell
                  sortDirection={orderBy === "transactionDate" ? order : false}
                >
                  <TableSortLabel
                    active={orderBy === "transactionDate"}
                    direction={orderBy === "transactionDate" ? order : "asc"}
                    onClick={() => handleRequestSort("transactionDate")}
                  >
                    {t("Date")}
                    {orderBy === "transactionDate" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
              {visibleColumns.transactionId && (
                <TableCell
                  sortDirection={orderBy === "transactionId" ? order : false}
                >
                  <TableSortLabel
                    active={orderBy === "transactionId"}
                    direction={orderBy === "transactionId" ? order : "asc"}
                    onClick={() => handleRequestSort("transactionId")}
                  >
                    {t("Transaction Id")}
                    {orderBy === "transactionId" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
              {visibleColumns.paymentMode && (
                <TableCell
                  sortDirection={orderBy === "paymentMode" ? order : false}
                >
                  <TableSortLabel
                    active={orderBy === "paymentMode"}
                    direction={orderBy === "paymentMode" ? order : "asc"}
                    onClick={() => handleRequestSort("paymentMode")}
                  >
                    {t("Payment Mode")}
                    {orderBy === "paymentMode" ? (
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
                <TableCell
                  sortDirection={
                    orderBy === "transactionStatus" ? order : false
                  }
                >
                  <TableSortLabel
                    active={orderBy === "transactionStatus"}
                    direction={orderBy === "transactionStatus" ? order : "asc"}
                    onClick={() => handleRequestSort("transactionStatus")}
                  >
                    {t("Status")}
                    {orderBy === "transactionStatus" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
              <TableCell>{t("Actions")}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedPayments.length > 0 ? (
              sortedPayments
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((payment, index) => (
                  <TableRow
                    key={index}
                    hover
                    sx={{
                      "&:last-child td, &:last-child th": { border: 0 },
                    }}
                  >
                    {visibleColumns.orderId && (
                      <TableCell>
                        <Typography variant="body2" fontWeight="medium">
                          {payment.orderId || "N/A"}
                        </Typography>
                      </TableCell>
                    )}
                    {visibleColumns.heiId && (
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
                            {payment.heiId?.charAt(0) || "N"}
                          </Avatar>
                          <Typography variant="body2">
                            {payment.heiId || "N/A"}
                          </Typography>
                        </Box>
                      </TableCell>
                    )}
                    {visibleColumns.serviceId && (
                      <TableCell>
                        <Chip
                          label={payment.serviceId || "N/A"}
                          size="small"
                          color="primary"
                          variant="outlined"
                          onClick={() => {}}
                        />
                      </TableCell>
                    )}
                    {visibleColumns.amount && (
                      <TableCell>
                        <Typography variant="body2">
                          ₹
                          {parseFloat(payment.transactionAmount).toLocaleString(
                            "en-IN"
                          )}
                        </Typography>
                      </TableCell>
                    )}
                    {visibleColumns.date && (
                      <TableCell>
                        <Typography variant="body2">
                          {new Date(payment.transactionDate).toLocaleDateString(
                            "en-IN",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            }
                          )}
                        </Typography>
                      </TableCell>
                    )}
                    {visibleColumns.transactionId && (
                      <TableCell>
                        <Typography variant="body2" color="textSecondary">
                          {payment.transactionId || "N/A"}
                        </Typography>
                      </TableCell>
                    )}
                    {visibleColumns.paymentMode && (
                      <TableCell>
                        <Typography variant="body2">
                          {payment.paymentMode || "N/A"}
                        </Typography>
                      </TableCell>
                    )}
                    {visibleColumns.status && (
                      <TableCell>
                        <Chip
                          label={payment.transactionStatus || "N/A"}
                          size="small"
                          color={getStatusColor(payment.transactionStatus)}
                          onClick={() => {}}
                        />
                      </TableCell>
                    )}

                    <TableCell>
                      <Box sx={{ display: "flex", gap: 1 }}>
                        {payment.transactionStatus === "Success" && (
                          <Tooltip title={t("View Transaction Receipt")}>
                            <IconButton
                              size="small"
                              onClick={() =>
                                handleViewReceipt(
                                  payment.orderId,
                                  payment.userId
                                )
                              }
                              color="primary"
                              disabled={loadingStates[payment.userId]?.receipt}
                            >
                              {loadingStates[payment.userId]?.receipt ? (
                                <CircularProgress size={20} color="inherit" />
                              ) : (
                                <ReceiptIcon fontSize="small" color="primary" />
                              )}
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
                      {t("No payments found")}
                    </Typography>
                    {selectedStatuses.length > 0 || searchTerm ? (
                      <Button
                        variant="text"
                        color="primary"
                        size="small"
                        onClick={handleResetFilters}
                      >
                        {t("Clear filters")}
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
        count={sortedPayments.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        sx={{ borderTop: `1px solid ${theme.palette.divider}` }}
      />
    </Paper>
  );
};

export default TransactionReport;
