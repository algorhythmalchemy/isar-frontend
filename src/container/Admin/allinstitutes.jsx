import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Button,
  TablePagination,
  TableSortLabel,
  TextField,
  InputAdornment,
  Toolbar,
} from "@mui/material";
import {
  Search as SearchIcon,
  FilterList as FilterListIcon,
} from "@mui/icons-material";
import { getAllInstitutes } from "@/lib/axiosApiServices";

const AllInstitutes = () => {
  const [institutes, setInstitutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("aisheId");
  const [searchText, setSearchText] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [columnFilters, setColumnFilters] = useState({
    aisheId: "",
    email: "",
    orgType: "", // <-- Added
    firstName: "",
    mobileno: "",
  });

  useEffect(() => {
    const fetchInstitutes = async () => {
      try {
        const data = await getAllInstitutes();
        setInstitutes(data);
        setFilteredData(data);
      } catch (err) {
        setError(err.message || "Failed to fetch institutes");
      } finally {
        setLoading(false);
      }
    };

    fetchInstitutes();
  }, []);

  useEffect(() => {
    let result = institutes;

    if (searchText) {
      result = result.filter((item) =>
        Object.values(item).some(
          (val) =>
            val &&
            val.toString().toLowerCase().includes(searchText.toLowerCase())
        )
      );
    }

    Object.keys(columnFilters).forEach((key) => {
      if (columnFilters[key]) {
        result = result.filter((item) =>
          item[key]
            ?.toString()
            .toLowerCase()
            .includes(columnFilters[key].toLowerCase())
        );
      }
    });

    setFilteredData(result);
    setPage(0);
  }, [searchText, columnFilters, institutes]);

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSearchChange = (event) => setSearchText(event.target.value);
  const handleColumnFilterChange = (columnName, value) =>
    setColumnFilters({ ...columnFilters, [columnName]: value });

  const stableSort = (array, comparator) => {
    const stabilized = array.map((el, index) => [el, index]);
    stabilized.sort((a, b) => {
      const order = comparator(a[0], b[0]);
      return order !== 0 ? order : a[1] - b[1];
    });
    return stabilized.map((el) => el[0]);
  };

  const getComparator = (order, orderBy) =>
    order === "desc"
      ? (a, b) => descendingComparator(a, b, orderBy)
      : (a, b) => -descendingComparator(a, b, orderBy);

  const descendingComparator = (a, b, orderBy) => {
    if (b[orderBy] < a[orderBy]) return -1;
    if (b[orderBy] > a[orderBy]) return 1;
    return 0;
  };

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", height: "100vh" }}>
        <CircularProgress />
      </Box>
    );

  if (error)
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          flexDirection: "column",
        }}
      >
        <Typography color="error" variant="h6">
          {error}
        </Typography>
        <Button variant="contained" onClick={() => window.location.reload()}>
          Retry
        </Button>
      </Box>
    );

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        All Institutions
      </Typography>

      <Toolbar
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          mb: 2,
          gap: 2,
        }}
      >
        <TextField
          variant="outlined"
          size="small"
          placeholder="Search..."
          value={searchText}
          onChange={handleSearchChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{ width: { xs: "100%", sm: 300 } }}
        />
        <Button
          variant="outlined"
          startIcon={<FilterListIcon />}
          onClick={() => {
            setColumnFilters({
              aisheId: "",
              email: "",
              orgType: "",
              firstName: "",
              mobileno: "",
            });
            setSearchText("");
          }}
        >
          Clear Filters
        </Button>
      </Toolbar>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <TableSortLabel
                  active={orderBy === "aisheId"}
                  direction={orderBy === "aisheId" ? order : "asc"}
                  onClick={() => handleRequestSort("aisheId")}
                >
                  AISHE ID
                </TableSortLabel>
                <TextField
                  size="small"
                  variant="standard"
                  placeholder="Filter"
                  value={columnFilters.aisheId}
                  onChange={(e) =>
                    handleColumnFilterChange("aisheId", e.target.value)
                  }
                  sx={{ mt: 1, width: "100%" }}
                />
              </TableCell>

              <TableCell>
                <TableSortLabel
                  active={orderBy === "email"}
                  direction={orderBy === "email" ? order : "asc"}
                  onClick={() => handleRequestSort("email")}
                >
                  Email
                </TableSortLabel>
                <TextField
                  size="small"
                  variant="standard"
                  placeholder="Filter"
                  value={columnFilters.email}
                  onChange={(e) =>
                    handleColumnFilterChange("email", e.target.value)
                  }
                  sx={{ mt: 1, width: "100%" }}
                />
              </TableCell>

              <TableCell>
                <TableSortLabel
                  active={orderBy === "orgType"}
                  direction={orderBy === "orgType" ? order : "asc"}
                  onClick={() => handleRequestSort("orgType")}
                >
                  Org Type
                </TableSortLabel>
                <TextField
                  size="small"
                  variant="standard"
                  placeholder="Filter"
                  value={columnFilters.orgType}
                  onChange={(e) =>
                    handleColumnFilterChange("orgType", e.target.value)
                  }
                  sx={{ mt: 1, width: "100%" }}
                />
              </TableCell>

              <TableCell>
                <TableSortLabel
                  active={orderBy === "firstName"}
                  direction={orderBy === "firstName" ? order : "asc"}
                  onClick={() => handleRequestSort("firstName")}
                >
                  First Name
                </TableSortLabel>
                <TextField
                  size="small"
                  variant="standard"
                  placeholder="Filter"
                  value={columnFilters.firstName}
                  onChange={(e) =>
                    handleColumnFilterChange("firstName", e.target.value)
                  }
                  sx={{ mt: 1, width: "100%" }}
                />
              </TableCell>

              <TableCell>
                <TableSortLabel
                  active={orderBy === "mobileno"}
                  direction={orderBy === "mobileno" ? order : "asc"}
                  onClick={() => handleRequestSort("mobileno")}
                >
                  Mobile No
                </TableSortLabel>
                <TextField
                  size="small"
                  variant="standard"
                  placeholder="Filter"
                  value={columnFilters.mobileno}
                  onChange={(e) =>
                    handleColumnFilterChange("mobileno", e.target.value)
                  }
                  sx={{ mt: 1, width: "100%" }}
                />
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {stableSort(filteredData, getComparator(order, orderBy))
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((institute) => (
                <TableRow key={institute.aisheId} hover>
                  <TableCell>{institute.aisheId}</TableCell>
                  <TableCell>{institute.email}</TableCell>
                  <TableCell>{institute.orgType}</TableCell>
                  <TableCell>{institute.firstName}</TableCell>
                  <TableCell>{institute.mobileno}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 50]}
        component="div"
        count={filteredData.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        sx={{ mt: 2 }}
      />
    </Box>
  );
};

export default AllInstitutes;
