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
import useNotifier from "@/components/NotifierProvider/useNotifier";
import {
  createOrganisation,
  getAllOrganisations,
  deleteOrganisation,
  updateOrganisation,
  getOrganisationById,
  getAllRoleGroups,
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
    orgName: "",
    orgAddress: "",
    roleGroupId: "",
  });
  const [errors, setErrors] = useState({});
  const [organisations, setOrganisations] = useState([]);
  const [roleGroups, setRoleGroups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [orgToDelete, setOrgToDelete] = useState(null);
  const [editingOrg, setEditingOrg] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const { notify } = useNotifier();

  // Table state
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("orgName");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchOrganisations();
    fetchRoleGroups();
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
      notify({
        message: err?.message || "Failed to fetch organisations",
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "right",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchRoleGroups = async () => {
    try {
      const response = await getAllRoleGroups();
      const fetchedRoleGroups = response?.data || response;
      if (Array.isArray(fetchedRoleGroups)) {
        setRoleGroups(fetchedRoleGroups);
      } else {
        setRoleGroups([]);
      }
    } catch (err) {
      console.error("Failed to fetch role groups", err);
      notify({
        message: err?.message || "Failed to fetch role groups",
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "right",
        },
      });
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
      org.orgName?.toLowerCase().includes(searchLower) ||
      org.orgAddress?.toLowerCase().includes(searchLower) ||
      getRoleGroupName(org.roleGroup.roleGroupId)
        ?.toLowerCase()
        .includes(searchLower)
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

  // const validateForm = (data) => {
  //   const newErrors = {};

  //   if (!data.orgName.trim()) {
  //     newErrors.orgName = "Organisation name is required";
  //   } else if (data.orgName.length < 3) {
  //     newErrors.orgName = "Organisation name must be at least 3 characters";
  //   }

  //   if (!data.orgAddress.trim()) {
  //     newErrors.orgAddress = "Organisation address is required";
  //   }

  //   if (!data.roleGroupId) {
  //     newErrors.roleGroupId = "Role group must be selected";
  //   }

  //   return newErrors;
  // };

  const validateForm = (data) => {
    const newErrors = {};

    // Validate orgName (5-250 chars, A-Za-z.()/',& -)
    if (!data.orgName.trim()) {
      newErrors.orgName = "Organisation name is required";
    } else if (data.orgName.length < 5 || data.orgName.length > 250) {
      newErrors.orgName = "Must be between 5-250 characters";
    } else if (!/^[A-Za-z.()/',& \ -]+$/.test(data.orgName)) {
      newErrors.orgName = "Only alphabets, spaces and .()/',&- are allowed";
    }

    // Validate orgAddress (5-250 chars, A-Za-z0-9.()/',& -)
    if (!data.orgAddress.trim()) {
      newErrors.orgAddress = "Organisation address is required";
    } else if (data.orgAddress.length < 5 || data.orgAddress.length > 250) {
      newErrors.orgAddress = "Must be between 5-250 characters";
    } else if (!/^[A-Za-z0-9.()/',& \ -]+$/.test(data.orgAddress)) {
      newErrors.orgAddress =
        "Only alphabets, numbers, spaces and .()/',&- are allowed";
    }

    // Validate roleGroupId
    if (!data.roleGroupId) {
      newErrors.roleGroupId = "Role group must be selected";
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
          id: formData.orgId,
          orgName: formData.orgName.trim(),
          orgAddress: formData.orgAddress.trim(),
          roleGroupId: formData.roleGroupId,
        };
        const res = await updateOrganisation(payload);
        notify({
          message: res?.message || "Organisation updated successfully!",
          variant: "success",
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "right",
          },
        });
        setEditDialogOpen(false);
        setEditingOrg(null);
      } else {
        const payload = {
          orgName: formData.orgName.trim(),
          orgAddress: formData.orgAddress.trim(),
          roleGroupId: formData.roleGroupId,
        };
        const res = await createOrganisation(payload);
        notify({
          message: res?.message || "Organisation created successfully!",
          variant: "success",
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "right",
          },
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
      notify({
        message: errorMessage,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "right",
        },
      });

      console.error("Error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      orgName: "",
      orgAddress: "",
      roleGroupId: "",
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
      const res = await deleteOrganisation(orgToDelete.orgId);
      notify({
        message: res?.message || "Organisation deleted successfully!",
        variant: "success",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "right",
        },
      });
      setOrganisations((prev) =>
        prev.filter((org) => org.orgId !== orgToDelete.orgId)
      );
      // Adjust page if we're on the last page with only one item
      if (filteredOrganisations.length % rowsPerPage === 1 && page > 0) {
        setPage(page - 1);
      }
    } catch (err) {
      notify({
        message: err?.message || "Failed to delete organisations",
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "right",
        },
      });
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
      const orgDetails = response.data || response;

      if (orgDetails) {
        setFormData({
          id: orgDetails.id || "",
          orgName: orgDetails.orgName || "",
          orgAddress: orgDetails.orgAddress || "",
          roleGroupId: orgDetails.roleGroupId || "",
        });
        setEditingOrg(orgDetails);
        setEditDialogOpen(true);
      }
    } catch (err) {
      notify({
        message: err?.message || "Failed to fetch organisation details",
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "right",
        },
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

  const getRoleGroupName = (roleGroupId) => {
    if (!roleGroupId) return "No role group assigned";
    const roleGroup = roleGroups.find(
      (group) => group.roleGroupId === roleGroupId
    );
    return roleGroup?.roleGroupName || `Role Group ${roleGroupId}`;
  };

  return (
    <Container maxWidth="xl">
      <Box sx={{ mt: 4, mb: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="body1" color="text.secondary">
            {organisations.length === 1
              ? "Total organisation"
              : "Total organisations"}{" "}
            count : {organisations.length}
            {searchTerm &&
              filteredOrganisations.length !== organisations.length &&
              ` (${filteredOrganisations.length} matching your search)`}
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
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              },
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
                  {/* <TableCell>
                    <TableSortLabel
                      active={orderBy === "orgId"}
                      direction={orderBy === "orgId" ? order : "asc"}
                      onClick={() => handleRequestSort("orgId")}
                    >
                      <Typography variant="subtitle2" fontWeight="bold">
                        ID
                      </Typography>
                    </TableSortLabel>
                  </TableCell> */}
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
                      Role Group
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
                      {/* <TableCell>
                        <Chip
                          label={org.orgId}
                          size="small"
                          variant="outlined"
                          color="primary"
                          onClick={() => {}}
                        />
                      </TableCell> */}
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
                          {getRoleGroupName(org.roleGroup.roleGroupId)}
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
                    <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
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
                    <TableCell colSpan={5} />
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
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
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
                    autoFocus
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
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

                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <FormControl fullWidth error={!!errors.roleGroupId}>
                    <InputLabel>Role Group</InputLabel>
                    <Select
                      value={formData.roleGroupId}
                      onChange={(e) =>
                        handleInputChange("roleGroupId", e.target.value)
                      }
                      input={<OutlinedInput label="Role Group" />}
                      disabled={submitting}
                    >
                      {roleGroups.map((group) => (
                        <MenuItem
                          key={group.roleGroupId}
                          value={group.roleGroupId}
                        >
                          {group.roleGroupName}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.roleGroupId && (
                      <Typography
                        variant="caption"
                        color="error"
                        sx={{ ml: 2, mt: 0.5 }}
                      >
                        {errors.roleGroupId}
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
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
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

                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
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

                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <FormControl fullWidth error={!!errors.roleGroupId}>
                    <InputLabel>Role Group</InputLabel>
                    <Select
                      value={formData.roleGroupId}
                      onChange={(e) =>
                        handleInputChange("roleGroupId", e.target.value)
                      }
                      input={<OutlinedInput label="Role Group" />}
                      disabled={submitting}
                    >
                      {roleGroups.map((group) => (
                        <MenuItem
                          key={group.roleGroupId}
                          value={group.roleGroupId}
                        >
                          {group.roleGroupName}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.roleGroupId && (
                      <Typography
                        variant="caption"
                        color="error"
                        sx={{ ml: 2, mt: 0.5 }}
                      >
                        {errors.roleGroupId}
                      </Typography>
                    )}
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

const ManageOrganization = () => <OrganisationManagement />;

export default ManageOrganization;
