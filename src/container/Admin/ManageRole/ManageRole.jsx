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
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Tabs,
  Tab,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";
import { SnackbarProvider, useSnackbar } from "notistack";
import { useAuth } from "@/context/AuthContext";
import {
  addRole,
  getAllRoles,
  deleteRole,
  getAllRoleGroups,
  addRoleGroup,
  updateRoleGroup,
  deleteRoleGroup,
} from "@/lib/axiosApiServices";

const RoleManagement = () => {
  const [activeTab, setActiveTab] = useState(0);
  return (
    <Container maxWidth="xl">
      <Box sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Role Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage role groups and roles for user access control
        </Typography>

        <Tabs
          value={activeTab}
          onChange={(e, newValue) => setActiveTab(newValue)}
          sx={{ mt: 3, mb: 3 }}
        >
          <Tab label="Role Groups" />
          <Tab label="Roles" />
        </Tabs>

        {activeTab === 0 ? <RoleGroupsTab /> : <RolesTab />}
      </Box>
    </Container>
  );
};

const RoleGroupsTab = () => {
  const [roleGroups, setRoleGroups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [roleGroupToDelete, setRoleGroupToDelete] = useState(null);
  const [roleGroupToEdit, setRoleGroupToEdit] = useState(null);
  const [roleGroupName, setRoleGroupName] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  const { userInfo } = useAuth();
  const username = userInfo?.userId?.toLowerCase();

  // Table state
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("roleGroupName");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchRoleGroups();
  }, []);

  const fetchRoleGroups = async () => {
    setLoading(true);
    try {
      const fetchedGroups = await getAllRoleGroups();
      if (Array.isArray(fetchedGroups)) {
        setRoleGroups(fetchedGroups);
      } else {
        setRoleGroups([]);
      }
    } catch (err) {
      console.error("Failed to fetch role groups", err);
      enqueueSnackbar("Failed to fetch role groups", { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  const validateRoleGroupName = (name) => {
    if (!name.trim()) return "Role group name is required.";
    if (name.length < 3) return "Name must be at least 3 characters long.";
    if (name.length > 50) return "Name must not exceed 50 characters.";
    if (
      roleGroups.some(
        (group) =>
          group.roleGroupName.toLowerCase() === name.toLowerCase() &&
          (!roleGroupToEdit ||
            group.roleGroupId !== roleGroupToEdit.roleGroupId)
      )
    )
      return "Role group name already exists.";
    return "";
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = roleGroupName.trim();
    const validationError = validateRoleGroupName(trimmedName);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      await addRoleGroup({ roleGroupName: trimmedName, createdBy: username });
      enqueueSnackbar("Role group created successfully!", {
        variant: "success",
      });
      setRoleGroupName("");
      setAddDialogOpen(false);
      fetchRoleGroups();
      setPage(0);
    } catch (err) {
      enqueueSnackbar("Failed to create role group.", { variant: "error" });
      console.error("Error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = roleGroupName.trim();
    const validationError = validateRoleGroupName(trimmedName);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      await updateRoleGroup({
        roleGroupId: roleGroupToEdit.roleGroupId,
        roleGroupName: trimmedName,
      });
      enqueueSnackbar("Role group updated successfully!", {
        variant: "success",
      });
      setRoleGroupName("");
      setEditDialogOpen(false);
      fetchRoleGroups();
    } catch (err) {
      enqueueSnackbar("Failed to update role group.", { variant: "error" });
      console.error("Error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!roleGroupToDelete) return;

    try {
      await deleteRoleGroup(roleGroupToDelete.roleGroupId);
      enqueueSnackbar("Role group deleted successfully", {
        variant: "success",
      });
      setRoleGroups((prev) =>
        prev.filter(
          (group) => group.roleGroupId !== roleGroupToDelete.roleGroupId
        )
      );
      if (roleGroups.length % rowsPerPage === 1 && page > 0) {
        setPage(page - 1);
      }
    } catch (err) {
      enqueueSnackbar("Failed to delete role group.", { variant: "error" });
      console.error("Error:", err);
    } finally {
      setDeleteDialogOpen(false);
      setRoleGroupToDelete(null);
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
  const filteredGroups = roleGroups.filter((group) =>
    group.roleGroupName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Apply sorting and pagination to filtered data
  const sortedGroups = stableSort(
    filteredGroups,
    getComparator(order, orderBy)
  );
  const paginatedGroups = sortedGroups.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const emptyRows =
    page > 0
      ? Math.max(0, (1 + page) * rowsPerPage - filteredGroups.length)
      : 0;

  const handleEditClick = (group) => {
    setRoleGroupToEdit(group);
    setRoleGroupName(group.roleGroupName);
    setEditDialogOpen(true);
  };

  return (
    <>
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
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <TextField
            variant="outlined"
            size="small"
            placeholder="Search role groups..."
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
              setPage(0);
            }}
            sx={{ minWidth: 250 }}
          />
          <Typography variant="body2" color="text.secondary">
            {filteredGroups.length}{" "}
            {filteredGroups.length === 1 ? "Total group" : "Total groups"}
          </Typography>
        </Box>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={() => {
            setRoleGroupName("");
            setError("");
            setAddDialogOpen(true);
          }}
          sx={{ minWidth: 150 }}
        >
          Add Role Group
        </Button>
      </Box>

      {/* Role Groups List */}
      <Paper elevation={2} sx={{ borderRadius: 2, overflow: "hidden" }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "grey.50" }}>
                <TableCell>
                  <TableSortLabel
                    active={orderBy === "roleGroupId"}
                    direction={orderBy === "roleGroupId" ? order : "asc"}
                    onClick={() => handleRequestSort("roleGroupId")}
                  >
                    <Typography variant="subtitle2" fontWeight="bold">
                      Group ID
                    </Typography>
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel
                    active={orderBy === "roleGroupName"}
                    direction={orderBy === "roleGroupName" ? order : "asc"}
                    onClick={() => handleRequestSort("roleGroupName")}
                  >
                    <Typography variant="subtitle2" fontWeight="bold">
                      Group Name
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
              ) : paginatedGroups.length > 0 ? (
                paginatedGroups.map((group) => (
                  <TableRow
                    key={group.roleGroupId}
                    hover
                    sx={{ "&:hover": { backgroundColor: "action.hover" } }}
                  >
                    <TableCell>
                      <Chip
                        label={group.roleGroupId}
                        size="small"
                        variant="outlined"
                        color="primary"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight="medium">
                        {group.roleGroupName}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <IconButton
                        color="primary"
                        onClick={() => handleEditClick(group)}
                        size="small"
                        sx={{ mr: 1 }}
                      >
                        <EditIcon />
                      </IconButton>
                      {/* <IconButton
                        color="error"
                        onClick={() => {
                          setRoleGroupToDelete(group);
                          setDeleteDialogOpen(true);
                        }}
                        size="small"
                        sx={{
                          "&:hover": {
                            backgroundColor: "error.light",
                            color: "error.contrastText",
                          },
                        }}
                      >
                        <DeleteIcon />
                      </IconButton> */}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} align="center" sx={{ py: 4 }}>
                    <Alert severity="info" sx={{ display: "inline-flex" }}>
                      {searchTerm
                        ? "No role groups match your search criteria"
                        : "No role groups found. Create your first role group using the button above."}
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
          count={filteredGroups.length}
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

      {/* Add Role Group Dialog */}
      <Dialog
        open={addDialogOpen}
        onClose={() => setAddDialogOpen(false)}
        aria-labelledby="add-group-dialog-title"
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle id="add-group-dialog-title">
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <AddIcon color="primary" />
            <Typography variant="h6">Add New Role Group</Typography>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleAddSubmit} sx={{ mt: 2 }}>
            <TextField
              fullWidth
              label="Role Group Name"
              variant="outlined"
              value={roleGroupName}
              onChange={(e) => {
                setRoleGroupName(e.target.value.trimStart());
                if (error) setError("");
              }}
              error={!!error}
              helperText={error || "Enter a unique role group name"}
              required
              margin="normal"
              disabled={submitting}
              placeholder="e.g., Administration, Reviewers"
              autoFocus
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            onClick={() => setAddDialogOpen(false)}
            variant="outlined"
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button
            onClick={handleAddSubmit}
            variant="contained"
            color="primary"
            disabled={submitting || !roleGroupName.trim()}
            startIcon={<AddIcon />}
            sx={{ minWidth: 120 }}
          >
            {submitting ? "Creating..." : "Create Group"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Role Group Dialog */}
      <Dialog
        open={editDialogOpen}
        onClose={() => setEditDialogOpen(false)}
        aria-labelledby="edit-group-dialog-title"
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle id="edit-group-dialog-title">
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <EditIcon color="primary" />
            <Typography variant="h6">Edit Role Group</Typography>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleEditSubmit} sx={{ mt: 2 }}>
            <TextField
              fullWidth
              label="Role Group Name"
              variant="outlined"
              value={roleGroupName}
              onChange={(e) => {
                setRoleGroupName(e.target.value.trimStart());
                if (error) setError("");
              }}
              error={!!error}
              helperText={error || "Enter a unique role group name"}
              required
              margin="normal"
              disabled={submitting}
              autoFocus
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            onClick={() => setEditDialogOpen(false)}
            variant="outlined"
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button
            onClick={handleEditSubmit}
            variant="contained"
            color="primary"
            disabled={submitting || !roleGroupName.trim()}
            startIcon={<EditIcon />}
            sx={{ minWidth: 120 }}
          >
            {submitting ? "Updating..." : "Update Group"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
      >
        <DialogTitle id="delete-dialog-title">
          Confirm Role Group Deletion
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="delete-dialog-description">
            Are you sure you want to delete the role group "
            {roleGroupToDelete?.roleGroupName}"? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDeleteDialogOpen(false)} variant="outlined">
            Cancel
          </Button>
          <Button
            onClick={handleDeleteConfirm}
            color="error"
            variant="contained"
            autoFocus
          >
            Delete Group
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

const RolesTab = () => {
  const [roles, setRoles] = useState([]);
  const [roleGroups, setRoleGroups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [roleToDelete, setRoleToDelete] = useState(null);
  const [roleName, setRoleName] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("");
  const [error, setError] = useState("");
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
    fetchRoleGroups();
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

  const fetchRoleGroups = async () => {
    try {
      const fetchedGroups = await getAllRoleGroups();
      if (Array.isArray(fetchedGroups)) {
        setRoleGroups(fetchedGroups);
      } else {
        setRoleGroups([]);
      }
    } catch (err) {
      console.error("Failed to fetch role groups", err);
      enqueueSnackbar("Failed to fetch role groups", { variant: "error" });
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

    if (!selectedGroup) {
      setError("Please select a role group");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      await addRole({
        roleName: trimmedName,
        roleGroupId: selectedGroup,
      });
      enqueueSnackbar("Role created successfully!", { variant: "success" });
      setRoleName("");
      setSelectedGroup("");
      setAddDialogOpen(false);
      fetchRoles();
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
  const filteredRoles = roles.filter(
    (role) =>
      role.roleName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (role.roleGroupName &&
        role.roleGroupName.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Apply sorting and pagination to filtered data
  const sortedRoles = stableSort(filteredRoles, getComparator(order, orderBy));
  const paginatedRoles = sortedRoles.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - filteredRoles.length) : 0;

  const handleDeleteConfirm = async () => {
    if (!roleToDelete) return;

    try {
      await deleteRole(roleToDelete.roleId);
      enqueueSnackbar("Role deleted successfully", { variant: "success" });
      setRoles((prev) =>
        prev.filter((role) => role.roleId !== roleToDelete.roleId)
      );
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

  const getGroupName = (groupId) => {
    console.log(groupId);
    const group = roleGroups.find((g) => g.roleGroupId === groupId);
    console.log(roleGroups);
    return group ? group.roleGroupName : "Unknown Group";
  };

  return (
    <>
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
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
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
              setPage(0);
            }}
            sx={{ minWidth: 250 }}
          />
          <Typography variant="body2" color="text.secondary">
            {filteredRoles.length}{" "}
            {filteredRoles.length === 1 ? "role" : "roles"} total
          </Typography>
        </Box>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={() => {
            setRoleName("");
            setSelectedGroup("");
            setError("");
            setAddDialogOpen(true);
          }}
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
                <TableCell>
                  <TableSortLabel
                    active={orderBy === "roleGroupName"}
                    direction={orderBy === "roleGroupName" ? order : "asc"}
                    onClick={() => handleRequestSort("roleGroupName")}
                  >
                    <Typography variant="subtitle2" fontWeight="bold">
                      Role Group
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
                Array.from({ length: rowsPerPage }).map((_, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Skeleton variant="text" width={60} />
                    </TableCell>
                    <TableCell>
                      <Skeleton variant="text" width={120} />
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
                    <TableCell>
                      <Typography variant="body2">
                        {role.roleGroupName ||
                          getGroupName(role.roleGroup.roleGroupId)}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <IconButton
                        color="error"
                        onClick={() => {
                          setRoleToDelete(role);
                          setDeleteDialogOpen(true);
                        }}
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
                  <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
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
                  <TableCell colSpan={4} />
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
        onClose={() => setAddDialogOpen(false)}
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
                if (error) setError("");
              }}
              error={!!error && !error.includes("role group")}
              helperText={
                error && !error.includes("role group")
                  ? error
                  : "Enter a unique role name (letters, numbers, underscore, hyphen only)"
              }
              required
              margin="normal"
              disabled={submitting}
              placeholder="e.g., admin, moderator, viewer"
              autoFocus
            />
            <FormControl fullWidth margin="normal" required>
              <InputLabel id="role-group-label">Role Group</InputLabel>
              <Select
                labelId="role-group-label"
                id="role-group-select"
                value={selectedGroup}
                label="Role Group"
                onChange={(e) => {
                  setSelectedGroup(e.target.value);
                  if (error === "Please select a role group") setError("");
                }}
                error={!!error && error.includes("role group")}
              >
                {roleGroups.map((group) => (
                  <MenuItem key={group.roleGroupId} value={group.roleGroupId}>
                    {group.roleGroupName}
                  </MenuItem>
                ))}
              </Select>
              {error && error.includes("role group") && (
                <Typography color="error" variant="caption">
                  {error}
                </Typography>
              )}
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            onClick={() => setAddDialogOpen(false)}
            variant="outlined"
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            color="primary"
            disabled={submitting || !roleName.trim() || !selectedGroup}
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
        onClose={() => setDeleteDialogOpen(false)}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
      >
        <DialogTitle id="delete-dialog-title">
          Confirm Role Deletion
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="delete-dialog-description">
            Are you sure you want to delete the role "{roleToDelete?.roleName}"?
            This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDeleteDialogOpen(false)} variant="outlined">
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
    </>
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
    <RoleManagement />
  </SnackbarProvider>
);

export default ManageRole;
