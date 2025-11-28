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
} from "@mui/icons-material";
import { getAllInstitutes } from "@/lib/axiosApiServices";
import { visuallyHidden } from "@mui/utils";

const AllInstitutes = () => {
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
  const [dense, setDense] = useState(false);
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("aisheId");
  const [selectedOrgTypes, setSelectedOrgTypes] = useState([]);
  const [visibleColumns, setVisibleColumns] = useState({
    aisheId: true,
    email: true,
    orgType: true,
    firstName: true,
    mobileno: true,
  });

  // Get unique organization types from data
  const orgTypeOptions = [
    ...new Set(institutes.map((item) => item.orgType)),
  ].filter(Boolean);

  const fetchInstitutes = async () => {
    try {
      setLoading(true);
      const response = await getAllInstitutes();

      if (response) {
        setInstitutes(response);
        setFilteredData(response);
      } else {
        setError("No data received from server");
      }
    } catch (err) {
      // console.error("Fetch error:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to fetch institutes"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInstitutes();
  }, []);

  useEffect(() => {
    let result = institutes;

    if (searchTerm) {
      result = result.filter((item) =>
        Object.values(item).some(
          (val) =>
            val &&
            val.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    if (selectedOrgTypes.length > 0) {
      result = result.filter((item) => selectedOrgTypes.includes(item.orgType));
    }

    setFilteredData(result);
    setPage(0);
  }, [searchTerm, selectedOrgTypes, institutes]);

  const [filteredData, setFilteredData] = useState([]);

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
    if (b[orderBy] < a[orderBy]) return -1;
    if (b[orderBy] > a[orderBy]) return 1;
    return 0;
  };

  const handleChangePage = (event, newPage) => setPage(newPage);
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

  const handleColumnVisibilityChange = (column) => {
    setVisibleColumns((prev) => ({
      ...prev,
      [column]: !prev[column],
    }));
  };

  const handleOrgTypeFilterChange = (orgType) => {
    setSelectedOrgTypes((prev) =>
      prev.includes(orgType)
        ? prev.filter((type) => type !== orgType)
        : [...prev, orgType]
    );
  };

  const handleResetFilters = () => {
    setSelectedOrgTypes([]);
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

  const sortedInstitutes = stableSort(
    filteredData,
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
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          All Institutions
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <TextField
            variant="outlined"
            size="small"
            placeholder="Search institutes..."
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

          <Tooltip title="Filter by Organization Type">
            <IconButton
              onClick={handleFilterClick}
              color={selectedOrgTypes.length > 0 ? "primary" : "default"}
            >
              <Badge badgeContent={selectedOrgTypes.length} color="primary">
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

      {/* Organization Type Filter Menu */}
      <Menu
        anchorEl={filterAnchorEl}
        open={Boolean(filterAnchorEl)}
        onClose={handleMenuClose}
        TransitionComponent={Fade}
      >
        <MenuItem disabled>
          <Typography variant="subtitle2">
            Filter by Organization Type
          </Typography>
        </MenuItem>
        {orgTypeOptions.map((orgType) => (
          <MenuItem key={orgType}>
            <Checkbox
              checked={selectedOrgTypes.includes(orgType)}
              onChange={() => handleOrgTypeFilterChange(orgType)}
              color="primary"
              size="small"
            />
            <Chip
              label={orgType}
              size="small"
              color={orgType === "University" ? "primary" : "secondary"}
              variant="outlined"
              sx={{ ml: 1 }}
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
              {key === "aisheId"
                ? "AISHE ID"
                : key === "email"
                ? "Email"
                : key === "orgType"
                ? "Organization Type"
                : key === "firstName"
                ? "Name"
                : key === "mobileno"
                ? "Mobile Number"
                : key}
            </Typography>
          </MenuItem>
        ))}
      </Menu>

      <TableContainer sx={{ maxHeight: 600 }}>
        <Table
          stickyHeader
          aria-label="institutes table"
          size={dense ? "small" : "medium"}
        >
          <TableHead>
            <TableRow sx={{ backgroundColor: theme.palette.primary.main }}>
              {visibleColumns.aisheId && (
                <TableCell
                  sortDirection={orderBy === "aisheId" ? order : false}
                  sx={{ color: "dark", fontWeight: 600 }}
                >
                  <TableSortLabel
                    active={orderBy === "aisheId"}
                    direction={orderBy === "aisheId" ? order : "asc"}
                    onClick={() => handleRequestSort("aisheId")}
                    sx={{ color: "dark !important" }}
                  >
                    AISHE ID
                    {orderBy === "aisheId" ? (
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
                  sortDirection={orderBy === "email" ? order : false}
                  sx={{ color: "dark", fontWeight: 600 }}
                >
                  <TableSortLabel
                    active={orderBy === "email"}
                    direction={orderBy === "email" ? order : "asc"}
                    onClick={() => handleRequestSort("email")}
                    sx={{ color: "dark !important" }}
                  >
                    Email
                    {orderBy === "email" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
              {visibleColumns.orgType && (
                <TableCell
                  sortDirection={orderBy === "orgType" ? order : false}
                  sx={{ color: "dark", fontWeight: 600 }}
                >
                  <TableSortLabel
                    active={orderBy === "orgType"}
                    direction={orderBy === "orgType" ? order : "asc"}
                    onClick={() => handleRequestSort("orgType")}
                    sx={{ color: "dark !important" }}
                  >
                    Organization Type
                    {orderBy === "orgType" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
              {visibleColumns.firstName && (
                <TableCell
                  sortDirection={orderBy === "firstName" ? order : false}
                  sx={{ color: "dark", fontWeight: 600 }}
                >
                  <TableSortLabel
                    active={orderBy === "firstName"}
                    direction={orderBy === "firstName" ? order : "asc"}
                    onClick={() => handleRequestSort("firstName")}
                    sx={{ color: "dark !important" }}
                  >
                    Name
                    {orderBy === "firstName" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
              {visibleColumns.mobileno && (
                <TableCell
                  sortDirection={orderBy === "mobileno" ? order : false}
                  sx={{ color: "dark", fontWeight: 600 }}
                >
                  <TableSortLabel
                    active={orderBy === "mobileno"}
                    direction={orderBy === "mobileno" ? order : "asc"}
                    onClick={() => handleRequestSort("mobileno")}
                    sx={{ color: "dark !important" }}
                  >
                    Mobile Number
                    {orderBy === "mobileno" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              )}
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
                      "&:nth-of-type(even)": {
                        backgroundColor: theme.palette.action.hover,
                      },
                    }}
                  >
                    {visibleColumns.aisheId && (
                      <TableCell>
                        <Chip
                          label={institute.aisheId}
                          color="primary"
                          size="small"
                          onClick={() => {}}
                        />
                      </TableCell>
                    )}
                    {visibleColumns.email && (
                      <TableCell>
                        <Typography variant="body2">
                          {institute.email}
                        </Typography>
                      </TableCell>
                    )}
                    {visibleColumns.orgType && (
                      <TableCell>
                        <Chip
                          label={institute.orgType}
                          color={
                            institute.orgType === "University"
                              ? "primary"
                              : "secondary"
                          }
                          size="small"
                          onClick={() => {}}
                        />
                      </TableCell>
                    )}
                    {visibleColumns.firstName && (
                      <TableCell>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                          }}
                        >
                          <Avatar
                            sx={{
                              width: 32,
                              height: 32,
                              bgcolor: theme.palette.secondary.main,
                            }}
                          >
                            {institute.firstName?.charAt(0) || "?"}
                          </Avatar>
                          <Typography variant="body2">
                            {institute.firstName}
                          </Typography>
                        </Box>
                      </TableCell>
                    )}
                    {visibleColumns.mobileno && (
                      <TableCell>
                        <Typography variant="body2">
                          {institute.mobileno}
                        </Typography>
                      </TableCell>
                    )}
                  </TableRow>
                ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={Object.keys(visibleColumns).length}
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
                    {(selectedOrgTypes.length > 0 || searchTerm) && (
                      <Button
                        variant="text"
                        color="primary"
                        size="small"
                        onClick={handleResetFilters}
                      >
                        Clear filters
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

export default AllInstitutes;
