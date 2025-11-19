"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Box,
  TextField,
  InputAdornment,
  CircularProgress,
  TablePagination,
  TableSortLabel,
  Tooltip,
  useTheme,
  styled,
  Checkbox,
  FormControlLabel,
  Switch,
  Fade,
  Badge,
} from "@mui/material";

import MoreVertIcon from "@mui/icons-material/MoreVert";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import RefreshIcon from "@mui/icons-material/Refresh";
import ViewColumnIcon from "@mui/icons-material/ViewColumn";
import FilterListIcon from "@mui/icons-material/FilterList";

import { getInstituteStatusList } from "@/lib/axiosApiServices";

import SurveyStatus from "./SurveyStatus";

const StyledTableContainer = styled(Paper)(({ theme }) => ({
  borderRadius: "12px",
  boxShadow: "0 4px 20px 0 rgba(0,0,0,0.08)",
  transition: "transform 0.3s, box-shadow 0.3s",
}));

const getStatusColor = (status) => {
  const lower = status?.toLowerCase();
  if (lower === "completed") return "success";
  if (lower === "pending") return "warning";
  if (lower === "in progress") return "info";
  if (lower === "rejected") return "error";
  return "default";
};

const useSortableData = (items, sortConfig) => {
  const sorted = useMemo(() => {
    let sortable = [...items];
    if (sortConfig.key !== null) {
      sortable.sort((a, b) => {
        const aValue = a[sortConfig.key]?.toString()?.toLowerCase() ?? "";
        const bValue = b[sortConfig.key]?.toString()?.toLowerCase() ?? "";
        if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }
    return sortable;
  }, [items, sortConfig]);

  return { items: sorted };
};

const SurveySummary = () => {
  const theme = useTheme();

  const [institutes, setInstitutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedInstitute, setSelectedInstitute] = useState(null);

  const [sortConfig, setSortConfig] = useState({
    key: "nameOfInstitute",
    direction: "asc",
  });

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");

  const [anchorEl, setAnchorEl] = useState(null);
  const [actionRow, setActionRow] = useState(null);
  const openMenu = Boolean(anchorEl);

  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const [columnAnchorEl, setColumnAnchorEl] = useState(null);

  const [selectedTypes, setSelectedTypes] = useState([]);

  // FIXED: visibleColumns initializes once, correctly
  const [visibleColumns, setVisibleColumns] = useState({});

  const [dense, setDense] = useState(false);

  const requestSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getInstituteStatusList();
      setInstitutes(data || []);

      if (data && data.length > 0) {
        setSortConfig({
          key: "nameOfInstitute",
          direction: "asc",
        });
      }
    } catch (err) {
      setError(err.message || "Failed to fetch institute data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const institutionTypeOptions = useMemo(() => {
    const types = new Set();
    institutes.forEach(
      (inst) => inst?.institutionType && types.add(inst.institutionType)
    );
    return Array.from(types);
  }, [institutes]);

  const columns = useMemo(() => {
    if (!institutes || institutes.length === 0) return [];

    const excluded = ["instituteId"];

    return Object.keys(institutes[0])
      .filter((key) => !excluded.includes(key))
      .map((key) => ({
        accessorKey: key,
        header: key
          .replace(/([A-Z])/g, " $1")
          .replace(/^./, (str) => str.toUpperCase()),
      }));
  }, [institutes]);

  /** --------------------------
   * FIXED: Proper visible column initializer
   * Must run AFTER columns is defined
   --------------------------- */
  useEffect(() => {
    if (columns.length > 0 && Object.keys(visibleColumns).length === 0) {
      const defaultVisible = [
        "nameOfInstitute",
        "institutionType",
        "mhrdAisheId",
        "subcategory",
        "institutionEmailId",
        "instituteTrackingId",
      ];

      const visibilityMap = {};
      columns.forEach((c) => {
        visibilityMap[c.accessorKey] = defaultVisible.includes(c.accessorKey);
      });

      setVisibleColumns(visibilityMap);
    }
  }, [columns]);

  const handleMenuClick = (e, row) => {
    setAnchorEl(e.currentTarget);
    setActionRow(row);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setActionRow(null);
  };

  const handleRowAction = (row) => {
    setSelectedInstitute({
      id: row.instituteId,
      name: row.nameOfInstitute,
    });
    handleMenuClose();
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

  const handleFilterClick = (e) => setFilterAnchorEl(e.currentTarget);
  const handleFilterClose = () => setFilterAnchorEl(null);

  const handleColumnClick = (e) => setColumnAnchorEl(e.currentTarget);
  const handleColumnClose = () => setColumnAnchorEl(null);

  const handleTypeToggle = (type) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
    setPage(0);
  };

  const handleResetFilters = () => {
    setSelectedTypes([]);
    setSearchTerm("");
    setPage(0);
    handleFilterClose();
  };

  const handleToggleColumn = (key) => {
    setVisibleColumns((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleDenseToggle = () => setDense((d) => !d);

  const filteredInstitutes = useMemo(() => {
    const term = searchTerm.toLowerCase();
    if (!term) return institutes;

    return institutes.filter((row) =>
      Object.values(row).some((v) => v?.toString().toLowerCase().includes(term))
    );
  }, [institutes, searchTerm]);

  const typeFiltered = useMemo(() => {
    if (selectedTypes.length === 0) return filteredInstitutes;
    return filteredInstitutes.filter((row) =>
      selectedTypes.includes(row.institutionType)
    );
  }, [filteredInstitutes, selectedTypes]);

  const { items: sortedInstitutes } = useSortableData(typeFiltered, sortConfig);

  const paginated = sortedInstitutes.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const visibleCount =
    Object.keys(visibleColumns).length === 0
      ? columns.length
      : Object.values(visibleColumns).filter(Boolean).length;

  const getCellContent = (row, key) => {
    const v = row[key];

    if (key === "nameOfInstitute")
      return (
        <Typography fontWeight="medium" color="primary.main">
          {v || "N/A"}
        </Typography>
      );

    if (key === "mhrdAisheId") {
      const firstChar = v?.[0]?.toUpperCase() ?? "";
      let chipColor = "default";

      switch (firstChar) {
        case "C":
          chipColor = "success"; // green
          break;
        case "U":
          chipColor = "warning"; // orange
          break;
        case "S":
          chipColor = "info"; // blue-ish
          break;

        default:
          chipColor = "primary";
      }

      return (
        <Chip
          label={v || "N/A"}
          color={chipColor}
          size="small"
          sx={{ fontWeight: 600, textTransform: "uppercase" }}
        />
      );
    }

    if (key === "status")
      return (
        <Chip
          label={v || "N/A"}
          color={getStatusColor(v)}
          size="small"
          sx={{ textTransform: "capitalize", fontWeight: 600 }}
        />
      );

    return <Typography>{v?.toString() ?? "-"}</Typography>;
  };

  if (loading)
    return (
      <Box p={5} textAlign="center">
        <CircularProgress size={40} />
        <Typography mt={2}>Loading data...</Typography>
      </Box>
    );

  if (error)
    return (
      <Box p={5} textAlign="center" color="error.main">
        <Typography>{error}</Typography>
        <Button
          startIcon={<RefreshIcon />}
          variant="outlined"
          onClick={fetchData}
          sx={{ mt: 2 }}
        >
          Retry
        </Button>
      </Box>
    );

  if (columns.length === 0)
    return (
      <Box p={5} textAlign="center">
        <Typography>No data found.</Typography>
        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={fetchData}
          sx={{ mt: 2 }}
        >
          Refresh
        </Button>
      </Box>
    );

  return (
    <Box p={3} sx={{ width: "100%" }}>
      {/* Header bar */}
      <Box
        sx={{
          mb: 4,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Typography variant="h5" fontWeight="bold">
          Survey Summary
        </Typography>

        <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
          <TextField
            size="small"
            placeholder="Search Institutes..."
            value={searchTerm}
            onChange={handleSearch}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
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
            sx={{
              minWidth: 320,
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
                background: theme.palette.background.paper,
              },
            }}
          />

          {/* Buttons */}
          <Tooltip title="Filter by Type">
            <IconButton
              onClick={handleFilterClick}
              color={selectedTypes.length > 0 ? "primary" : "default"}
              size="small"
            >
              <Badge badgeContent={selectedTypes.length} color="primary">
                <FilterListIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          <Tooltip title="Toggle Columns">
            <IconButton size="small" onClick={handleColumnClick}>
              <ViewColumnIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title="Dense padding">
            <FormControlLabel
              control={<Switch checked={dense} onChange={handleDenseToggle} />}
              label="Dense"
              labelPlacement="start"
              sx={{ ml: 0 }}
            />
          </Tooltip>

          <Tooltip title="Refresh">
            <IconButton
              onClick={fetchData}
              size="small"
              sx={{
                background: theme.palette.background.paper,
                borderRadius: "12px",
                "&:hover": { background: theme.palette.action.hover },
              }}
            >
              <RefreshIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* Table */}
      <StyledTableContainer>
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table stickyHeader size={dense ? "small" : "medium"}>
            <TableHead>
              <TableRow>
                {(Object.keys(visibleColumns).length === 0
                  ? columns
                  : columns.filter((c) => visibleColumns[c.accessorKey])
                ).map((col) => (
                  <TableCell
                    key={col.accessorKey}
                    sx={{ backgroundColor: theme.palette.background.paper }}
                  >
                    <TableSortLabel
                      active={sortConfig.key === col.accessorKey}
                      direction={
                        sortConfig.key === col.accessorKey
                          ? sortConfig.direction
                          : "asc"
                      }
                      onClick={() => requestSort(col.accessorKey)}
                    >
                      {col.header}
                    </TableSortLabel>
                  </TableCell>
                ))}
                <TableCell
                  sx={{ backgroundColor: theme.palette.background.paper }}
                  align="right"
                >
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {paginated.map((row, index) => (
                <TableRow key={row.instituteId || index} hover>
                  {(Object.keys(visibleColumns).length === 0
                    ? columns
                    : columns.filter((c) => visibleColumns[c.accessorKey])
                  ).map((col) => (
                    <TableCell key={col.accessorKey}>
                      {getCellContent(row, col.accessorKey)}
                    </TableCell>
                  ))}

                  <TableCell align="right">
                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuClick(e, row)}
                    >
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}

              {paginated.length === 0 && (
                <TableRow>
                  <TableCell colSpan={visibleCount + 1} align="center">
                    <Typography>No matching institutes found.</Typography>
                    {(selectedTypes.length > 0 || searchTerm) && (
                      <Button onClick={handleResetFilters} size="small">
                        Clear filters
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={typeFiltered.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </StyledTableContainer>

      {/* Filter menu */}
      <Menu
        anchorEl={filterAnchorEl}
        open={Boolean(filterAnchorEl)}
        onClose={handleFilterClose}
        TransitionComponent={Fade}
      >
        <MenuItem disabled>
          <Typography>Filter by Type</Typography>
        </MenuItem>

        {institutionTypeOptions.length === 0 && (
          <MenuItem disabled>No types</MenuItem>
        )}

        {institutionTypeOptions.map((type) => (
          <MenuItem key={type}>
            <Checkbox
              checked={selectedTypes.includes(type)}
              onChange={() => handleTypeToggle(type)}
            />
            {type}
          </MenuItem>
        ))}

        <MenuItem>
          <Button fullWidth onClick={handleResetFilters}>
            Reset Filters
          </Button>
        </MenuItem>
      </Menu>

      {/* Column menu */}
      <Menu
        anchorEl={columnAnchorEl}
        open={Boolean(columnAnchorEl)}
        onClose={handleColumnClose}
        TransitionComponent={Fade}
      >
        <MenuItem disabled>
          <Typography>Visible Columns</Typography>
        </MenuItem>

        {columns.map((col) => (
          <MenuItem key={col.accessorKey}>
            <Checkbox
              checked={visibleColumns[col.accessorKey] ?? true}
              onChange={() => handleToggleColumn(col.accessorKey)}
            />
            {col.header}
          </MenuItem>
        ))}
      </Menu>

      {/* Action menu */}
      <Menu anchorEl={anchorEl} open={openMenu} onClose={handleMenuClose}>
        <MenuItem onClick={() => handleRowAction(actionRow)}>
          View Details
        </MenuItem>
      </Menu>

      {/* Survey Dialog */}
      <Dialog
        open={!!selectedInstitute}
        onClose={() => setSelectedInstitute(null)}
        fullWidth
        maxWidth="xl"
      >
        <DialogTitle>
          Survey summary for:
          <strong style={{ color: theme.palette.primary.main, marginLeft: 6 }}>
            {selectedInstitute?.name}
          </strong>
          <IconButton
            onClick={() => setSelectedInstitute(null)}
            sx={{ float: "right" }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers sx={{ height: "75vh" }}>
          {selectedInstitute?.id && (
            <SurveyStatus instituteId={selectedInstitute.id} />
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default SurveySummary;
