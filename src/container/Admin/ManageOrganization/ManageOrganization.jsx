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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  OutlinedInput,
  Grid,
  TableSortLabel,
  TablePagination,
  InputAdornment,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import BusinessIcon from "@mui/icons-material/Business";
import SearchIcon from "@mui/icons-material/Search";
import { SnackbarProvider, useSnackbar } from "notistack";
import {
  createOrganisation,
  getAllOrganisations,
  deleteOrganisation,
  updateOrganisation,
  getOrganisationById,
  getAllRoles,
} from "@/lib/axiosApiServices";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

const OrganisationManagement = () => {
  const [formData, setFormData] = useState({
    orgCode: "",
    orgName: "",
    orgAddress: "",
    roles: [],
  });
  const [errors, setErrors] = useState({});
  const [organisations, setOrganisations] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [orgToDelete, setOrgToDelete] = useState(null);
  const [editingOrg, setEditingOrg] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  // Table state
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("orgName");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchOrganisations();
    fetchRoles();
  }, []);

  const fetchOrganisations = async () => {
    setLoading(true);
    try {
      const response = await getAllOrganisations();
      const fetchedOrgs = response?.data || response;
      if (Array.isArray(fetchedOrgs)) {
        setOrganisations(fetchedOrgs);
      } else {
        setOrganisations([]);
      }
    } catch (err) {
      console.error("Failed to fetch organisations", err);
      enqueueSnackbar("Failed to fetch organisations", { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  const fetchRoles = async () => {
    try {
      const response = await getAllRoles();
      const fetchedRoles = response?.data || response;
      if (Array.isArray(fetchedRoles)) {
        setRoles(fetchedRoles);
      } else {
        setRoles([]);
      }
    } catch (err) {
      console.error("Failed to fetch roles", err);
      enqueueSnackbar("Failed to fetch roles", { variant: "error" });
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
  const filteredOrganisations = organisations.filter((org) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      org.orgCode?.toLowerCase().includes(searchLower) ||
      org.orgName?.toLowerCase().includes(searchLower) ||
      org.orgAddress?.toLowerCase().includes(searchLower) ||
      getRoleNames(org.roles).toLowerCase().includes(searchLower)
    );
  });

  // Apply sorting and pagination to filtered data
  const sortedOrganisations = stableSort(
    filteredOrganisations,
    getComparator(order, orderBy)
  );
  const paginatedOrganisations = sortedOrganisations.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  // Empty rows for consistent table height
  const emptyRows =
    page > 0
      ? Math.max(0, (1 + page) * rowsPerPage - filteredOrganisations.length)
      : 0;

  const validateForm = (data) => {
    const newErrors = {};

    if (!data.orgCode.trim()) {
      newErrors.orgCode = "Organisation code is required";
    } else if (data.orgCode.length < 2) {
      newErrors.orgCode = "Organisation code must be at least 2 characters";
    }

    if (!data.orgName.trim()) {
      newErrors.orgName = "Organisation name is required";
    } else if (data.orgName.length < 3) {
      newErrors.orgName = "Organisation name must be at least 3 characters";
    }

    if (!data.orgAddress.trim()) {
      newErrors.orgAddress = "Organisation address is required";
    }

    if (!data.roles || data.roles.length === 0) {
      newErrors.roles = "At least one role must be selected";
    }

    // Check for duplicate org code (only for new organisations)
    if (
      !editingOrg &&
      organisations.some(
        (org) =>
          org.orgCode?.toLowerCase() === data.orgCode.toLowerCase() &&
          org.orgId !== editingOrg?.orgId
      )
    ) {
      newErrors.orgCode = "Organisation code already exists";
    }

    return newErrors;
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      if (editingOrg) {
        const payload = {
          id: editingOrg.orgId,
          orgCode: formData.orgCode.trim(),
          orgName: formData.orgName.trim(),
          orgAddress: formData.orgAddress.trim(),
        };
        await updateOrganisation(payload);
        enqueueSnackbar("Organisation updated successfully!", {
          variant: "success",
        });
        setEditDialogOpen(false);
        setEditingOrg(null);
      } else {
        const payload = {
          orgCode: formData.orgCode.trim(),
          orgName: formData.orgName.trim(),
          orgAddress: formData.orgAddress.trim(),
          roles: formData.roles,
        };
        await createOrganisation(payload);
        enqueueSnackbar("Organisation created successfully!", {
          variant: "success",
        });
        setAddDialogOpen(false);
      }

      resetForm();
      fetchOrganisations();
      setPage(0); // Reset to first page
    } catch (err) {
      const errorMessage = editingOrg
        ? "Failed to update organisation"
        : "Failed to create organisation";
      enqueueSnackbar(errorMessage, { variant: "error" });
      console.error("Error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      orgCode: "",
      orgName: "",
      orgAddress: "",
      roles: [],
    });
    setErrors({});
  };

  const handleDeleteClick = (org) => {
    setOrgToDelete(org);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!orgToDelete) return;

    try {
      await deleteOrganisation(orgToDelete.orgId);
      enqueueSnackbar("Organisation deleted successfully", {
        variant: "success",
      });
      setOrganisations((prev) =>
        prev.filter((org) => org.orgId !== orgToDelete.orgId)
      );
      // Adjust page if we're on the last page with only one item
      if (filteredOrganisations.length % rowsPerPage === 1 && page > 0) {
        setPage(page - 1);
      }
    } catch (err) {
      enqueueSnackbar("Failed to delete organisation", { variant: "error" });
      console.error("Error:", err);
    } finally {
      setDeleteDialogOpen(false);
      setOrgToDelete(null);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setOrgToDelete(null);
  };

  const handleEditClick = async (org) => {
    try {
      const response = await getOrganisationById(org.orgId);
      const orgDetails = response?.data || response;
      if (orgDetails) {
        setFormData({
          orgCode: orgDetails.orgCode || "",
          orgName: orgDetails.orgName || "",
          orgAddress: orgDetails.orgAddress || "",
          roles: orgDetails.roles?.map((role) => role.roleId) || [],
        });
        setEditingOrg(orgDetails);
        setEditDialogOpen(true);
      }
    } catch (err) {
      enqueueSnackbar("Failed to fetch organisation details", {
        variant: "error",
      });
      console.error("Error:", err);
    }
  };

  const handleAddDialogOpen = () => {
    setAddDialogOpen(true);
  };

  const handleAddDialogClose = () => {
    setAddDialogOpen(false);
    resetForm();
  };

  const handleEditDialogClose = () => {
    setEditDialogOpen(false);
    setEditingOrg(null);
    resetForm();
  };

  const getRoleNames = (roleData) => {
    if (!roleData || roleData.length === 0) return "No roles assigned";

    if (
      roleData[0] &&
      typeof roleData[0] === "object" &&
      roleData[0].roleName
    ) {
      return roleData.map((role) => role.roleName).join(", ");
    } else {
      return roleData
        .map(
          (roleId) =>
            roles.find((role) => role.roleId === roleId)?.roleName ||
            `Role ${roleId}`
        )
        .join(", ");
    }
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
            Organisation Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Create and manage organisations with role assignments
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
            placeholder="Search organisations..."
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
            sx={{ minWidth: 180 }}
          >
            Add Organisation
          </Button>
        </Box>

        {/* Organisations List */}
        <Paper elevation={2} sx={{ borderRadius: 2, overflow: "hidden" }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "grey.50" }}>
                  <TableCell>
                    <TableSortLabel
                      active={orderBy === "orgId"}
                      direction={orderBy === "orgId" ? order : "asc"}
                      onClick={() => handleRequestSort("orgId")}
                    >
                      <Typography variant="subtitle2" fontWeight="bold">
                        ID
                      </Typography>
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    <TableSortLabel
                      active={orderBy === "orgCode"}
                      direction={orderBy === "orgCode" ? order : "asc"}
                      onClick={() => handleRequestSort("orgCode")}
                    >
                      <Typography variant="subtitle2" fontWeight="bold">
                        Code
                      </Typography>
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    <TableSortLabel
                      active={orderBy === "orgName"}
                      direction={orderBy === "orgName" ? order : "asc"}
                      onClick={() => handleRequestSort("orgName")}
                    >
                      <Typography variant="subtitle2" fontWeight="bold">
                        Name
                      </Typography>
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>
                    <Typography variant="subtitle2" fontWeight="bold">
                      Address
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="subtitle2" fontWeight="bold">
                      Roles
                    </Typography>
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
                  Array.from({ length: rowsPerPage }).map((_, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <Skeleton variant="text" width={40} />
                      </TableCell>
                      <TableCell>
                        <Skeleton variant="text" width={80} />
                      </TableCell>
                      <TableCell>
                        <Skeleton variant="text" width={120} />
                      </TableCell>
                      <TableCell>
                        <Skeleton variant="text" width={100} />
                      </TableCell>
                      <TableCell>
                        <Skeleton variant="text" width={100} />
                      </TableCell>
                      <TableCell align="center">
                        <Skeleton variant="circular" width={40} height={40} />
                      </TableCell>
                    </TableRow>
                  ))
                ) : paginatedOrganisations.length > 0 ? (
                  paginatedOrganisations.map((org) => (
                    <TableRow
                      key={org.orgId}
                      hover
                      sx={{ "&:hover": { backgroundColor: "action.hover" } }}
                    >
                      <TableCell>
                        <Chip
                          label={org.orgId}
                          size="small"
                          variant="outlined"
                          color="primary"
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight="medium">
                          {org.orgCode}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{org.orgName}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography
                          variant="body2"
                          noWrap
                          sx={{ maxWidth: 200 }}
                        >
                          {org.orgAddress}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {getRoleNames(org.roles)}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Box
                          sx={{
                            display: "flex",
                            gap: 1,
                            justifyContent: "center",
                          }}
                        >
                          <IconButton
                            color="primary"
                            onClick={() => handleEditClick(org)}
                            size="small"
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            color="error"
                            onClick={() => handleDeleteClick(org)}
                            size="small"
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                      <Alert severity="info" sx={{ display: "inline-flex" }}>
                        {searchTerm
                          ? "No organisations match your search criteria"
                          : "No organisations found. Create your first organisation."}
                      </Alert>
                    </TableCell>
                  </TableRow>
                )}
                {!loading && emptyRows > 0 && (
                  <TableRow style={{ height: 53 * emptyRows }}>
                    <TableCell colSpan={6} />
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Pagination */}
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredOrganisations.length}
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

        {/* Add Organisation Dialog */}
        <Dialog
          open={addDialogOpen}
          onClose={handleAddDialogClose}
          maxWidth="sm"
          fullWidth
          aria-labelledby="add-dialog-title"
        >
          <DialogTitle id="add-dialog-title">
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <BusinessIcon color="primary" />
              <Typography variant="h6">Add New Organisation</Typography>
            </Box>
          </DialogTitle>
          <DialogContent>
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Organisation Code"
                    variant="outlined"
                    value={formData.orgCode}
                    onChange={(e) =>
                      handleInputChange("orgCode", e.target.value.trimStart())
                    }
                    error={!!errors.orgCode}
                    helperText={
                      errors.orgCode || "Enter a unique organisation code"
                    }
                    required
                    disabled={submitting}
                    placeholder="e.g., Dean, NAAC, DEPT01"
                    autoFocus
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Organisation Name"
                    variant="outlined"
                    value={formData.orgName}
                    onChange={(e) =>
                      handleInputChange("orgName", e.target.value.trimStart())
                    }
                    error={!!errors.orgName}
                    helperText={
                      errors.orgName || "Enter the full organisation name"
                    }
                    required
                    disabled={submitting}
                    placeholder="e.g., Dean Organisation"
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Organisation Address"
                    variant="outlined"
                    multiline
                    rows={2}
                    value={formData.orgAddress}
                    onChange={(e) =>
                      handleInputChange(
                        "orgAddress",
                        e.target.value.trimStart()
                      )
                    }
                    error={!!errors.orgAddress}
                    helperText={
                      errors.orgAddress || "Enter the organisation's address"
                    }
                    required
                    disabled={submitting}
                    placeholder="Enter the complete address"
                  />
                </Grid>

                <Grid item xs={12}>
                  <FormControl fullWidth error={!!errors.roles}>
                    <InputLabel>Roles</InputLabel>
                    <Select
                      multiple
                      value={formData.roles}
                      onChange={(e) =>
                        handleInputChange("roles", e.target.value)
                      }
                      input={<OutlinedInput label="Roles" />}
                      renderValue={(selected) => (
                        <Box
                          sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}
                        >
                          {selected.map((value) => {
                            const role = roles.find((r) => r.roleId === value);
                            return (
                              <Chip
                                key={value}
                                label={role?.roleName || `Role ${value}`}
                                size="small"
                              />
                            );
                          })}
                        </Box>
                      )}
                      MenuProps={MenuProps}
                      disabled={submitting}
                    >
                      {roles.map((role) => (
                        <MenuItem key={role.roleId} value={role.roleId}>
                          {role.roleName}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.roles && (
                      <Typography
                        variant="caption"
                        color="error"
                        sx={{ ml: 2, mt: 0.5 }}
                      >
                        {errors.roles}
                      </Typography>
                    )}
                  </FormControl>
                </Grid>
              </Grid>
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
              disabled={submitting}
              sx={{ minWidth: 120 }}
            >
              {submitting ? "Creating..." : "Create"}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Edit Organisation Dialog */}
        <Dialog
          open={editDialogOpen}
          onClose={handleEditDialogClose}
          maxWidth="sm"
          fullWidth
          aria-labelledby="edit-dialog-title"
        >
          <DialogTitle id="edit-dialog-title">
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <BusinessIcon color="primary" />
              <Typography variant="h6">Edit Organisation</Typography>
            </Box>
          </DialogTitle>
          <DialogContent>
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Organisation Code"
                    variant="outlined"
                    value={formData.orgCode}
                    onChange={(e) =>
                      handleInputChange("orgCode", e.target.value.trimStart())
                    }
                    error={!!errors.orgCode}
                    helperText={errors.orgCode}
                    required
                    disabled={submitting}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Organisation Name"
                    variant="outlined"
                    value={formData.orgName}
                    onChange={(e) =>
                      handleInputChange("orgName", e.target.value.trimStart())
                    }
                    error={!!errors.orgName}
                    helperText={errors.orgName}
                    required
                    disabled={submitting}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Organisation Address"
                    variant="outlined"
                    multiline
                    rows={2}
                    value={formData.orgAddress}
                    onChange={(e) =>
                      handleInputChange(
                        "orgAddress",
                        e.target.value.trimStart()
                      )
                    }
                    error={!!errors.orgAddress}
                    helperText={errors.orgAddress}
                    required
                    disabled={submitting}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Alert severity="info" sx={{ mb: 2 }}>
                    Note: Role updates may require separate API call as per
                    current API specification.
                  </Alert>
                  <FormControl fullWidth error={!!errors.roles} disabled>
                    <InputLabel>Roles (View Only)</InputLabel>
                    <Select
                      multiple
                      value={formData.roles}
                      input={<OutlinedInput label="Roles (View Only)" />}
                      renderValue={(selected) => (
                        <Box
                          sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}
                        >
                          {selected.map((value) => {
                            const role = roles.find((r) => r.roleId === value);
                            return (
                              <Chip
                                key={value}
                                label={role?.roleName || `Role ${value}`}
                                size="small"
                              />
                            );
                          })}
                        </Box>
                      )}
                      MenuProps={MenuProps}
                    >
                      {roles.map((role) => (
                        <MenuItem key={role.roleId} value={role.roleId}>
                          {role.roleName}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </Box>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={handleEditDialogClose} variant="outlined">
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              variant="contained"
              color="primary"
              disabled={submitting}
              sx={{ minWidth: 120 }}
            >
              {submitting ? "Updating..." : "Update"}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog
          open={deleteDialogOpen}
          onClose={handleDeleteCancel}
          aria-labelledby="delete-dialog-title"
        >
          <DialogTitle id="delete-dialog-title">
            Confirm Organisation Deletion
          </DialogTitle>
          <DialogContent>
            <DialogContentText>
              Are you sure you want to delete the organisation "
              {orgToDelete?.orgName}"? This action cannot be undone and may
              affect users associated with this organisation.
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
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Container>
  );
};

const OrganisationManagementWithProvider = () => (
  <SnackbarProvider
    maxSnack={3}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "right",
    }}
    dense
  >
    <OrganisationManagement />
  </SnackbarProvider>
);

export default OrganisationManagementWithProvider;
