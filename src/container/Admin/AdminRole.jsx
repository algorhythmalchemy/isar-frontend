"use client";
import { useState, useEffect, useRef } from "react";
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
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Alert,
  Skeleton,
  Container,
  TableSortLabel,
  TablePagination,
  InputAdornment,
  Tabs,
  Tab,
} from "@mui/material";

import * as Yup from "yup";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { useAuth } from "@/context/AuthContext";
import {
  getAllRoles,
  getAllRoleGroups,
  addRoleGroup,
  updateRoleGroup,
  deleteRoleGroup,
} from "@/lib/axiosApiServices";
import { useTranslation } from "react-i18next";

const RoleManagement = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState(0);
  return (
    <Container maxWidth="xl">
      <Box sx={{ mt: 4, mb: 4 }}>
        <Tabs
          value={activeTab}
          onChange={(e, newValue) => setActiveTab(newValue)}
          sx={{ mt: 3, mb: 3 }}
        >
          <Tab label={t("Role Groups")} />
          <Tab label={t("Roles")} />
        </Tabs>

        {activeTab === 0 ? <RoleGroupsTab /> : <RolesTab />}
      </Box>
    </Container>
  );
};

const RoleGroupsTab = () => {
  const { t } = useTranslation();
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
  const { notify } = useNotifier();

  const { userInfo } = useAuth();
  const username = userInfo?.userId?.toLowerCase();

  // Avoid double API call in React Strict Mode
  const fetchOnceRef = useRef(false);

  // Table state
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("roleGroupName");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (fetchOnceRef.current) return;
    fetchOnceRef.current = true;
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
      notify({
        message: err?.message || "Failed to fetch role groups",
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

  const validateRoleGroupName = Yup.object().shape({
    roleGroupName: Yup.string()
      .required("Please enter a role group name.")
      .min(1, "Role group name must have at least 1 character.")
      .max(20, "Role group name cannot be longer than 20 characters.")
      .matches(
        /^[a-zA-Z\s]+$/,
        "Role group name can only contain letters and spaces."
      ),
  });

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = roleGroupName.trim();

    try {
      await validateRoleGroupName.validate({ roleGroupName: trimmedName });

      const nameExists = roleGroups.some(
        (group) =>
          group.roleGroupName.toLowerCase() === trimmedName.toLowerCase()
      );
      if (nameExists) {
        setError("Role group name already exists.");
        return;
      }

      setError("");
      setSubmitting(true);

      const res = await addRoleGroup({
        roleGroupName: trimmedName,
        createdBy: username,
      });

      notify({
        message: res?.message || "Role group created successfully!",
        variant: "success",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "right",
        },
      });

      setRoleGroupName("");
      setAddDialogOpen(false);
      fetchRoleGroups();
      setPage(0);
    } catch (err) {
      if (err.name === "ValidationError") {
        setError(err.message);
      } else {
        notify({
          message: err?.message || "Failed to create role group.",
          variant: "error",
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "right",
          },
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = roleGroupName.trim();

    try {
      await validateRoleGroupName.validate({ roleGroupName: trimmedName });

      const nameExists = roleGroups.some(
        (group) =>
          group.roleGroupName.toLowerCase() === trimmedName.toLowerCase() &&
          group.roleGroupId !== roleGroupToEdit.roleGroupId
      );
      if (nameExists) {
        setError("Role group name already exists.");
        return;
      }

      setError("");
      setSubmitting(true);

      const res = await updateRoleGroup({
        roleGroupId: roleGroupToEdit.roleGroupId,
        roleGroupName: trimmedName,
      });

      notify({
        message: res?.message || "Role group updated successfully!",
        variant: "success",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "right",
        },
      });

      setRoleGroupName("");
      setEditDialogOpen(false);
      fetchRoleGroups();
    } catch (err) {
      if (err.name === "ValidationError") {
        setError(err.message);
      } else {
        notify({
          message: err?.message || "Failed to update role group.",
          variant: "error",
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "right",
          },
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!roleGroupToDelete) return;

    try {
      const res = await deleteRoleGroup(roleGroupToDelete.roleGroupId);
      notify({
        message: res?.message || "Role group deleted successfully!",
        variant: "success",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "right",
        },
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
      notify({
        message: err?.message || "Failed to delete role group.",
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "right",
        },
      });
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
            placeholder={t("Search role groups")}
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
              setPage(0);
            }}
            sx={{ minWidth: 250 }}
          />
          <Typography variant="body2" color="text.secondary">
            {filteredGroups.length}{" "}
            {filteredGroups.length === 1 ? t("Total group") : t("Total groups")}
          </Typography>
        </Box>
      </Box>

      <Paper elevation={2} sx={{ borderRadius: 2, overflow: "hidden" }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "grey.50" }}>
                <TableCell>
                  <TableSortLabel
                    active={orderBy === "roleGroupName"}
                    direction={orderBy === "roleGroupName" ? order : "asc"}
                    onClick={() => handleRequestSort("roleGroupName")}
                  >
                    <Typography variant="subtitle2" fontWeight="bold">
                      {t("Group Name")}
                    </Typography>
                  </TableSortLabel>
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
                      <Typography variant="body2" fontWeight="medium">
                        {group.roleGroupName}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={2} align="center" sx={{ py: 4 }}>
                    <Alert severity="info" sx={{ display: "inline-flex" }}>
                      {searchTerm
                        ? "No role groups match your search criteria"
                        : "No role groups found."}
                    </Alert>
                  </TableCell>
                </TableRow>
              )}

              {!loading && emptyRows > 0 && (
                <TableRow style={{ height: 53 * emptyRows }}>
                  <TableCell colSpan={2} />
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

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

      {/* Add Group Dialog */}
      <Dialog
        open={addDialogOpen}
        onClose={() => setAddDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <AddIcon color="primary" />
            <Typography variant="h6">{t("Add New Role Group")}</Typography>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleAddSubmit} sx={{ mt: 2 }}>
            <TextField
              fullWidth
              label={t("Roll Group Name")}
              variant="outlined"
              value={roleGroupName}
              onChange={(e) => {
                setRoleGroupName(e.target.value.trimStart());
                if (error) setError("");
              }}
              error={!!error}
              helperText={error || t("Enter a unique role group name")}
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
            {t("Cancel")}
          </Button>
          <Button
            onClick={handleAddSubmit}
            variant="contained"
            color="primary"
            disabled={submitting || !roleGroupName.trim()}
            startIcon={<AddIcon />}
            sx={{ minWidth: 120 }}
          >
            {submitting ? t("Creating...") : t("Create Group")}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog
        open={editDialogOpen}
        onClose={() => setEditDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <EditIcon color="primary" />
            <Typography variant="h6">{t("Edit Role Group")}</Typography>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleEditSubmit} sx={{ mt: 2 }}>
            <TextField
              fullWidth
              label={t("Roll Group Name")}
              variant="outlined"
              value={roleGroupName}
              onChange={(e) => {
                setRoleGroupName(e.target.value.trimStart());
                if (error) setError("");
              }}
              error={!!error}
              helperText={error || t("Enter a unique role group name")}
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
            {t("Cancel")}
          </Button>
          <Button
            onClick={handleEditSubmit}
            variant="contained"
            color="primary"
            disabled={submitting || !roleGroupName.trim()}
            startIcon={<EditIcon />}
            sx={{ minWidth: 120 }}
          >
            {submitting ? t("Updating") : t("Update Group")}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Confirm Role Group Deletion</DialogTitle>
        <DialogContent>
          <DialogContentText>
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
  const { t } = useTranslation();
  const { notify } = useNotifier();
  const [roles, setRoles] = useState([]);
  const [roleGroups, setRoleGroups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Prevent double API calls
  const fetchOnceRef = useRef(false);

  // Table state
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("roleName");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    if (fetchOnceRef.current) return;
    fetchOnceRef.current = true;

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
      notify({
        message: err?.message || "Failed to fetch roles",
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
      const fetchedGroups = await getAllRoleGroups();
      if (Array.isArray(fetchedGroups)) {
        setRoleGroups(fetchedGroups);
      } else {
        setRoleGroups([]);
      }
    } catch (err) {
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

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const descendingComparator = (a, b, orderBy) => {
    if (b[orderBy] < a[orderBy]) return -1;
    if (b[orderBy] > a[orderBy]) return 1;
    return 0;
  };

  const getComparator = (order, orderBy) =>
    order === "desc"
      ? (a, b) => descendingComparator(a, b, orderBy)
      : (a, b) => -descendingComparator(a, b, orderBy);

  const stableSort = (array, comparator) => {
    const stabilized = array.map((el, index) => [el, index]);
    stabilized.sort((a, b) => {
      const sortOrder = comparator(a[0], b[0]);
      if (sortOrder !== 0) return sortOrder;
      return a[1] - b[1];
    });
    return stabilized.map((el) => el[0]);
  };

  const handleChangePage = (event, newPage) => setPage(newPage);

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const filteredRoles = roles.filter(
    (r) =>
      r.roleName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r.roleGroupName &&
        r.roleGroupName.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const sortedRoles = stableSort(filteredRoles, getComparator(order, orderBy));

  const paginatedRoles = sortedRoles.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - filteredRoles.length) : 0;

  const getGroupName = (groupId) => {
    const group = roleGroups.find((g) => g.roleGroupId === groupId);
    return group ? group.roleGroupName : "Unknown Group";
  };

  return (
    <>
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
            placeholder={t("Search role")}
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
              setPage(0);
            }}
            sx={{ minWidth: 250 }}
          />
          <Typography variant="body2" color="text.secondary">
            {filteredRoles.length}{" "}
            {filteredRoles.length === 1 ? t("Role") : t("Roles")} {t("Total")}
          </Typography>
        </Box>
      </Box>

      <Paper elevation={2} sx={{ borderRadius: 2, overflow: "hidden" }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "grey.50" }}>
                <TableCell>
                  <TableSortLabel
                    active={orderBy === "roleName"}
                    direction={orderBy === "roleName" ? order : "asc"}
                    onClick={() => handleRequestSort("roleName")}
                  >
                    <Typography variant="subtitle2" fontWeight="bold">
                      {t("Role Name")}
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
                      {t("Role Group")}
                    </Typography>
                  </TableSortLabel>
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
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={2} align="center" sx={{ py: 4 }}>
                    <Alert severity="info" sx={{ display: "inline-flex" }}>
                      {searchTerm
                        ? "No roles match your search criteria"
                        : "No roles found."}
                    </Alert>
                  </TableCell>
                </TableRow>
              )}

              {!loading && emptyRows > 0 && (
                <TableRow style={{ height: 53 * emptyRows }}>
                  <TableCell colSpan={2} />
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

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
    </>
  );
};

const ManageRole = () => <RoleManagement />;

export default ManageRole;
