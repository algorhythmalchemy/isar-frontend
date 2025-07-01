"use client";
import React, { useState, useEffect } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Chip,
  Alert,
  Skeleton,
  Container,
  TableSortLabel,
  TablePagination,
  InputAdornment,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import { SnackbarProvider, useSnackbar } from "notistack";
import { addRole, getAllRoles, deleteRole } from "@/lib/axiosApiServices";

const AddAndViewRoles = () => {
  const [roleName, setRoleName] = useState("");
  const [error, setError] = useState("");
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [roleToDelete, setRoleToDelete] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  // Table state
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("roleName");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    setLoading(true);
    try {
      const fetchedRoles = await getAllRoles();
      if (Array.isArray(fetchedRoles)) {
        setRoles(fetchedRoles);
      } else {
        setRoles([]);
      }
    } catch (err) {
      console.error("Failed to fetch roles", err);
      enqueueSnackbar("Failed to fetch roles", { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  const validateRoleName = (name) => {
    if (!name.trim()) return "Role name is required.";
    if (/\s/.test(name)) return "Role name must not contain spaces.";
    if (name.length < 3) return "Role name must be at least 3 characters long.";
    if (name.length > 50) return "Role name must not exceed 50 characters.";
    if (!/^[a-zA-Z0-9_-]+$/.test(name))
      return "Role name can only contain letters, numbers, underscores, and hyphens.";
    if (
      roles.some((role) => role.roleName.toLowerCase() === name.toLowerCase())
    )
      return "Role name already exists.";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = roleName.trim();
    const validationError = validateRoleName(trimmedName);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      await addRole({ roleName: trimmedName });
      enqueueSnackbar("Role created successfully!", { variant: "success" });
      setRoleName("");
      setAddDialogOpen(false);
      fetchRoles();
      // Reset to first page when adding new role
      setPage(0);
    } catch (err) {
      enqueueSnackbar("Failed to create role.", { variant: "error" });
      console.error("Error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  // Sorting functions
  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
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

  const getComparator = (order, orderBy) => {
    return order === "desc"
      ? (a, b) => descendingComparator(a, b, orderBy)
      : (a, b) => -descendingComparator(a, b, orderBy);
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

  // Pagination functions
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Search function
  const filteredRoles = roles.filter((role) =>
    role.roleName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Apply sorting and pagination to filtered data
  const sortedRoles = stableSort(filteredRoles, getComparator(order, orderBy));
  const paginatedRoles = sortedRoles.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  // Empty rows for consistent table height
  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - filteredRoles.length) : 0;

  const handleDeleteClick = (role) => {
    setRoleToDelete(role);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!roleToDelete) return;

    try {
      await deleteRole(roleToDelete.roleId);
      enqueueSnackbar("Role deleted successfully", { variant: "success" });
      setRoles((prev) =>
        prev.filter((role) => role.roleId !== roleToDelete.roleId)
      );
      // Adjust page if we're on the last page with only one item
      if (filteredRoles.length % rowsPerPage === 1 && page > 0) {
        setPage(page - 1);
      }
    } catch (err) {
      enqueueSnackbar("Failed to delete role.", { variant: "error" });
      console.error("Error:", err);
    } finally {
      setDeleteDialogOpen(false);
      setRoleToDelete(null);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setRoleToDelete(null);
  };

  const handleAddDialogOpen = () => {
    setAddDialogOpen(true);
  };

  const handleAddDialogClose = () => {
    setAddDialogOpen(false);
    setRoleName("");
    setError("");
  };

  return (
    <Container maxWidth="xl">
      <Box sx={{ mt: 4, mb: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h4"
            component="h1"
            gutterBottom
            fontWeight="bold"
          >
            Role Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Create and manage system roles for user access control
          </Typography>
        </Box>

        {/* Action Bar with Search and Add Button */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <TextField
            variant="outlined"
            size="small"
            placeholder="Search roles..."
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(0); // Reset to first page when searching
            }}
            sx={{ minWidth: 250 }}
          />
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            onClick={handleAddDialogOpen}
            sx={{ minWidth: 150 }}
          >
            Add New Role
          </Button>
        </Box>

        {/* Roles List */}
        <Paper elevation={2} sx={{ borderRadius: 2, overflow: "hidden" }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "grey.50" }}>
                  <TableCell>
                    <TableSortLabel
                      active={orderBy === "roleId"}
                      direction={orderBy === "roleId" ? order : "asc"}
                      onClick={() => handleRequestSort("roleId")}
                    >
                      <Typography variant="subtitle2" fontWeight="bold">
                        Role ID
                      </Typography>
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    <TableSortLabel
                      active={orderBy === "roleName"}
                      direction={orderBy === "roleName" ? order : "asc"}
                      onClick={() => handleRequestSort("roleName")}
                    >
                      <Typography variant="subtitle2" fontWeight="bold">
                        Role Name
                      </Typography>
                    </TableSortLabel>
                  </TableCell>
                  <TableCell align="center">
                    <Typography variant="subtitle2" fontWeight="bold">
                      Actions
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  // Loading skeletons
                  Array.from({ length: rowsPerPage }).map((_, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <Skeleton variant="text" width={60} />
                      </TableCell>
                      <TableCell>
                        <Skeleton variant="text" width={120} />
                      </TableCell>
                      <TableCell align="center">
                        <Skeleton variant="circular" width={40} height={40} />
                      </TableCell>
                    </TableRow>
                  ))
                ) : paginatedRoles.length > 0 ? (
                  paginatedRoles.map((role) => (
                    <TableRow
                      key={role.roleId}
                      hover
                      sx={{ "&:hover": { backgroundColor: "action.hover" } }}
                    >
                      <TableCell>
                        <Chip
                          label={role.roleId}
                          size="small"
                          variant="outlined"
                          color="primary"
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight="medium">
                          {role.roleName}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <IconButton
                          color="error"
                          onClick={() => handleDeleteClick(role)}
                          size="small"
                          sx={{
                            "&:hover": {
                              backgroundColor: "error.light",
                              color: "error.contrastText",
                            },
                          }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} align="center" sx={{ py: 4 }}>
                      <Alert severity="info" sx={{ display: "inline-flex" }}>
                        {searchTerm
                          ? "No roles match your search criteria"
                          : "No roles found. Create your first role using the button above."}
                      </Alert>
                    </TableCell>
                  </TableRow>
                )}
                {!loading && emptyRows > 0 && (
                  <TableRow style={{ height: 53 * emptyRows }}>
                    <TableCell colSpan={3} />
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Pagination */}
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredRoles.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            sx={{
              borderTop: "1px solid",
              borderColor: "divider",
            }}
          />
        </Paper>

        {/* Add Role Dialog */}
        <Dialog
          open={addDialogOpen}
          onClose={handleAddDialogClose}
          aria-labelledby="add-role-dialog-title"
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle id="add-role-dialog-title">
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <AddIcon color="primary" />
              <Typography variant="h6">Add New Role</Typography>
            </Box>
          </DialogTitle>
          <DialogContent>
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
              <TextField
                fullWidth
                label="Role Name"
                variant="outlined"
                value={roleName}
                onChange={(e) => {
                  setRoleName(e.target.value.trimStart());
                  if (error) setError(""); // Clear error on input change
                }}
                error={!!error}
                helperText={
                  error ||
                  "Enter a unique role name (letters, numbers, underscore, hyphen only)"
                }
                required
                margin="normal"
                disabled={submitting}
                placeholder="e.g., admin, moderator, viewer"
                autoFocus
              />
            </Box>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={handleAddDialogClose} variant="outlined">
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              variant="contained"
              color="primary"
              disabled={submitting || !roleName.trim()}
              startIcon={<AddIcon />}
              sx={{ minWidth: 120 }}
            >
              {submitting ? "Creating..." : "Create Role"}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog
          open={deleteDialogOpen}
          onClose={handleDeleteCancel}
          aria-labelledby="delete-dialog-title"
          aria-describedby="delete-dialog-description"
        >
          <DialogTitle id="delete-dialog-title">
            Confirm Role Deletion
          </DialogTitle>
          <DialogContent>
            <DialogContentText id="delete-dialog-description">
              Are you sure you want to delete the role "{roleToDelete?.roleName}
              "? This action cannot be undone and may affect users assigned to
              this role.
            </DialogContentText>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={handleDeleteCancel} variant="outlined">
              Cancel
            </Button>
            <Button
              onClick={handleDeleteConfirm}
              color="error"
              variant="contained"
              autoFocus
            >
              Delete Role
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Container>
  );
};

const ManageRole = () => (
  <SnackbarProvider
    maxSnack={3}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "right",
    }}
    dense
  >
    <AddAndViewRoles />
  </SnackbarProvider>
);

export default ManageRole;
