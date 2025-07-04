import React, { useState, useEffect, useMemo } from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  IconButton,
  Alert,
  Snackbar,
  Grid,
  Card,
  CardContent,
  Tabs,
  Tab,
  Tooltip,
  CircularProgress,
  FormHelperText,
  TableSortLabel,
  TablePagination,
  InputAdornment,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Search as SearchIcon,
  Refresh as RefreshIcon,
  Person as PersonIcon,
  Business as BusinessIcon,
  Group as GroupIcon,
} from "@mui/icons-material";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import {
  createUser,
  getAllUsers,
  getUsersByRole,
  getUsersByOrganisation,
  updateUser,
  getAllOrganisations,
  getAllRoles,
  getAllRoleGroups,
} from "@/lib/axiosApiServices";

// Validation Schema
const userValidationSchema = Yup.object({
  firstName: Yup.string()
    .matches(/^[A-Za-z]+$/, "First name must contain only letters")
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must not exceed 50 characters")
    .required("First name is required"),
  lastName: Yup.string()
    .matches(/^[A-Za-z]+$/, "Last name must contain only letters")
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must not exceed 50 characters")
    .required("Last name is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  mobile: Yup.string()
    .matches(/^[0-9]{10}$/, "Mobile number must be exactly 10 digits")
    .required("Mobile number is required"),
  orgId: Yup.number()
    .required("Organization is required")
    .min(1, "Please select an organization"),
  roleId: Yup.number()
    .required("Role is required")
    .min(1, "Please select a role"),
  roleGroupId: Yup.number()
    .required("Role Group is required")
    .min(1, "Please select a role group"),
});

const ManageUser = () => {
  // State management
  const [users, setUsers] = useState([]);
  const [organizations, setOrganizations] = useState([]);
  const [roles, setRoles] = useState([]);
  const [roleGroups, setRoleGroups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [tabValue, setTabValue] = useState(0);
  const [filterRole, setFilterRole] = useState("");
  const [filterOrg, setFilterOrg] = useState("");

  const [filteredRoleGroups, setFilteredRoleGroups] = useState([]); // Role groups filtered by selected org
  const [filteredRoles, setFilteredRoles] = useState([]); // Roles filtered by selected role group

  // Table state
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("firstName");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");

  // Formik setup
  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      mobile: "",
      orgId: "",
      roleId: "",
      roleGroupId: "",
    },
    validationSchema: userValidationSchema,
    onSubmit: handleSubmit,
  });

  // Fetch all users
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await getAllUsers();
      setUsers(data || []);
    } catch (error) {
      console.error("Failed to fetch users:", error);
      showSnackbar(error.message || "Failed to fetch users", "error");
    } finally {
      setLoading(false);
    }
  };

  // Fetch users by role
  const fetchUsersByRole = async (roleId) => {
    if (!roleId) return;
    setLoading(true);
    try {
      const data = await getUsersByRole(roleId);
      setUsers(data || []);
    } catch (error) {
      console.error("Failed to fetch users by role:", error);
      showSnackbar(error.message || "Failed to fetch users by role", "error");
    } finally {
      setLoading(false);
    }
  };

  // Fetch role groups by organization ID
  const fetchRoleGroupsByOrg = async (orgId) => {
    try {
      if (!orgId) {
        setFilteredRoleGroups([]);
        return;
      }
      const data = await getRoleGroupsByOrgId(orgId); // You'll need to implement this API
      setFilteredRoleGroups(data || []);
      setFilteredRoles([]); // Reset roles when org changes
      formik.setFieldValue("roleGroupId", ""); // Reset role group selection
      formik.setFieldValue("roleId", ""); // Reset role selection
    } catch (error) {
      console.error("Failed to fetch role groups:", error);
      showSnackbar(error.message || "Failed to fetch role groups", "error");
      setFilteredRoleGroups([]);
    }
  };

  // Fetch roles by role group ID
  const fetchRolesByGroup = async (roleGroupId) => {
    try {
      if (!roleGroupId) {
        setFilteredRoles([]);
        return;
      }
      const data = await getRolesByRoleGroupId(roleGroupId);
      setFilteredRoles(data || []);
      formik.setFieldValue("roleId", ""); // Reset role selection when group changes
    } catch (error) {
      console.error("Failed to fetch roles by group:", error);
      showSnackbar(error.message || "Failed to fetch roles by group", "error");
      setFilteredRoles([]);
    }
  };

  // Fetch users by organization
  const fetchUsersByOrg = async (orgId) => {
    if (!orgId) return;
    setLoading(true);
    try {
      const data = await getUsersByOrganisation(orgId);
      setUsers(data || []);
    } catch (error) {
      console.error("Failed to fetch users by organization:", error);
      showSnackbar(
        error.message || "Failed to fetch users by organization",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch all organizations
  const fetchOrganizations = async () => {
    try {
      const response = await getAllOrganisations(); // this returns the whole object
      // console.log(response);

      if (Array.isArray(response.data)) {
        setOrganizations(response.data);
      } else {
        setOrganizations([]);
        showSnackbar("Invalid organizations data format", "error");
      }
    } catch (error) {
      console.error("Failed to fetch organizations:", error);
      showSnackbar(error.message || "Failed to fetch organizations", "error");
      setOrganizations([]);
    }
  };

  // Fetch all roles groups
  const fetchRoleGroups = async () => {
    try {
      const data = await getAllRoleGroups(); // Use your actual API service
      setRoleGroups(data || []);
    } catch (error) {
      console.error("Failed to fetch role groups:", error);
      showSnackbar(error.message || "Failed to fetch role groups", "error");
    }
  };

  // Fetch all roles
  const fetchRoles = async () => {
    try {
      const data = await getAllRoles();
      // console.log(data);
      setRoles(data || []);
    } catch (error) {
      console.error("Failed to fetch roles:", error);
      showSnackbar(error.message || "Failed to fetch roles", "error");
    }
  };

  // Handle form submission
  async function handleSubmit(values) {
    try {
      const payload = {
        ...values,
        mobile: values.mobile.toString(),
        updateBy: "3d188576-45de-454b-bc48-6896ee3aff38",
      };

      if (editMode) {
        payload.username = selectedUser.username;
        await updateUser(payload);
        showSnackbar("User updated successfully!", "success");
      } else {
        await createUser(payload);
        showSnackbar("User created successfully!", "success");
      }
      fetchUsers();
      handleDialogClose();
    } catch (error) {
      console.error("Failed to submit user:", error);
      showSnackbar(error.message || "Failed to submit user", "error");
    }
  }

  // Dialog handlers
  const handleDialogOpen = (user = null) => {
    if (user) {
      setEditMode(true);
      setSelectedUser(user);
      formik.setValues({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        mobile: user.mobile.toString(),
        orgId: user.orgId || "",
        roleId: user.roleId || "",
        roleGroupId: user.roleGroupId || "",
      });
      // Fetch role groups for the user's organization
      if (user.orgId) {
        fetchRoleGroupsByOrg(user.orgId);
        // Fetch roles for the user's role group
        if (user.roleGroupId) {
          fetchRolesByGroup(user.roleGroupId);
        }
      }
    } else {
      setEditMode(false);
      setSelectedUser(null);
      formik.resetForm();
      setFilteredRoleGroups([]);
      setFilteredRoles([]);
    }
    setDialogOpen(true);
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    setEditMode(false);
    setSelectedUser(null);
    formik.resetForm();
  };

  // Snackbar handler
  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // Tab change handler
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setFilterRole("");
    setFilterOrg("");
    setSearchTerm("");

    switch (newValue) {
      case 0:
        fetchUsers();
        break;
      case 1:
        break;
      case 2:
        break;
      default:
        break;
    }
  };

  // Filter handlers
  const handleRoleFilter = (roleId) => {
    setFilterRole(roleId);
    if (roleId) {
      fetchUsersByRole(roleId);
    } else {
      fetchUsers();
    }
  };

  const handleOrgFilter = (orgId) => {
    setFilterOrg(orgId);
    if (orgId) {
      fetchUsersByOrg(orgId);
    } else {
      fetchUsers();
    }
  };

  // Sorting handlers
  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  // Pagination handlers
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Search handler
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    setPage(0);
  };

  // Filter and sort users
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchLower = searchTerm.toLowerCase();
      return (
        user.firstName?.toLowerCase().includes(searchLower) ||
        user.lastName?.toLowerCase().includes(searchLower) ||
        user.email?.toLowerCase().includes(searchLower) ||
        user.mobile?.toString().includes(searchTerm) ||
        (Array.isArray(organizations) &&
          organizations
            .find((org) => org.orgId === user.orgId)
            ?.orgName?.toLowerCase()
            .includes(searchLower)) ||
        (Array.isArray(roles) &&
          roles
            .find((role) => role.roleId === user.roleId)
            ?.roleName?.toLowerCase()
            .includes(searchLower)) ||
        user.status?.toLowerCase().includes(searchLower)
      );
    });
  }, [users, searchTerm, organizations, roles]);

  const sortedUsers = useMemo(() => {
    return [...filteredUsers].sort((a, b) => {
      let comparison = 0;
      let aValue, bValue;

      if (orderBy === "orgName") {
        const orgA = organizations.find((org) => org.orgId === a.orgId);
        const orgB = organizations.find((org) => org.orgId === b.orgId);
        aValue = orgA?.orgName || "";
        bValue = orgB?.orgName || "";
      } else if (orderBy === "roleName") {
        const roleA = roles.find((role) => role.roleId === a.roleId);
        const roleB = roles.find((role) => role.roleId === b.roleId);
        aValue = roleA?.roleName || "";
        bValue = roleB?.roleName || "";
      } else if (orderBy === "status") {
        aValue = a.status || "";
        bValue = b.status || "";
      } else {
        aValue = a[orderBy] || "";
        bValue = b[orderBy] || "";
      }

      if (orderBy === "mobile") {
        aValue = parseInt(aValue, 10) || 0;
        bValue = parseInt(bValue, 10) || 0;
      }

      if (aValue < bValue) comparison = -1;
      if (aValue > bValue) comparison = 1;

      return order === "desc" ? comparison * -1 : comparison;
    });
  }, [filteredUsers, order, orderBy, organizations, roles]);

  const paginatedUsers = useMemo(() => {
    return sortedUsers.slice(
      page * rowsPerPage,
      page * rowsPerPage + rowsPerPage
    );
  }, [sortedUsers, page, rowsPerPage]);

  // Initialize data
  // useEffect(() => {
  //   fetchUsers();
  //   fetchOrganizations();
  //   fetchRoles();
  //   fetchRoleGroups();
  // }, []);

  // Initialize data
  useEffect(() => {
    fetchUsers();
    fetchOrganizations();
    fetchRoles();
  }, []);

  // Update roles when role group changes
  useEffect(() => {
    if (formik.values.roleGroupId) {
      formik.setFieldValue("roleId", "");
    }
  }, [formik.values.roleGroupId]);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          component="h1"
          gutterBottom
          sx={{ fontWeight: 600 }}
        >
          User Management Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage users, roles, and organizations efficiently
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={4}>
          <Card sx={{ bgcolor: "primary.main", color: "white" }}>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <PersonIcon sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" component="div">
                    {users.length}
                  </Typography>
                  <Typography variant="body2">Total Users</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card sx={{ bgcolor: "success.main", color: "white" }}>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <BusinessIcon sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" component="div">
                    {organizations.length}
                  </Typography>
                  <Typography variant="body2">Organizations</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card sx={{ bgcolor: "warning.main", color: "white" }}>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <GroupIcon sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4" component="div">
                    {roles.length}
                  </Typography>
                  <Typography variant="body2">Available Roles</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Main Content */}
      <Paper sx={{ p: 3 }}>
        {/* Action Bar */}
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
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleDialogOpen()}
              sx={{ bgcolor: "primary.main" }}
            >
              Add User
            </Button>
            <Tooltip title="Refresh Data">
              <IconButton onClick={fetchUsers} color="primary">
                <RefreshIcon />
              </IconButton>
            </Tooltip>
          </Box>

          <TextField
            variant="outlined"
            size="small"
            placeholder="Search users..."
            value={searchTerm}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ minWidth: 250 }}
          />
        </Box>

        {/* Tabs for filtering */}
        <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}>
          <Tabs value={tabValue} onChange={handleTabChange}>
            <Tab label="All Users" />
            <Tab label="Filter by Role" />
            <Tab label="Filter by Organization" />
          </Tabs>
        </Box>

        {/* Filter Controls */}
        {tabValue === 1 && (
          <Box sx={{ mb: 3 }}>
            <FormControl sx={{ minWidth: 200 }}>
              <InputLabel>Select Role</InputLabel>
              <Select
                value={filterRole}
                onChange={(e) => handleRoleFilter(e.target.value)}
                label="Select Role"
              >
                <MenuItem value="">All Roles</MenuItem>
                {roles.map((role) => (
                  <MenuItem key={role.roleId} value={role.roleId}>
                    {role.roleName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        )}

        {tabValue === 2 && (
          <Box sx={{ mb: 3 }}>
            <FormControl sx={{ minWidth: 200 }}>
              <InputLabel>Select Organization</InputLabel>
              <Select
                value={filterOrg}
                onChange={(e) => handleOrgFilter(e.target.value)}
                label="Select Organization"
              >
                <MenuItem value="">All Organizations</MenuItem>
                {organizations.map((org) => (
                  <MenuItem key={org.orgId} value={org.orgId}>
                    {org.orgName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        )}

        {/* Users Table */}
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: "grey.50" }}>
                <TableCell sx={{ fontWeight: 600 }}>
                  <TableSortLabel
                    active={orderBy === "firstName"}
                    direction={orderBy === "firstName" ? order : "asc"}
                    onClick={() => handleRequestSort("firstName")}
                  >
                    Name
                  </TableSortLabel>
                </TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Email</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Mobile</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>
                  <TableSortLabel
                    active={orderBy === "orgName"}
                    direction={orderBy === "orgName" ? order : "asc"}
                    onClick={() => handleRequestSort("orgName")}
                  >
                    Organization
                  </TableSortLabel>
                </TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Role Group</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>
                  <TableSortLabel
                    active={orderBy === "status"}
                    direction={orderBy === "status" ? order : "asc"}
                    onClick={() => handleRequestSort("status")}
                  >
                    Status
                  </TableSortLabel>
                </TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Institute ID</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>AISHE ID</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>
                  Organization Type
                </TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={10} align="center" sx={{ py: 4 }}>
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              ) : paginatedUsers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={10} align="center" sx={{ py: 4 }}>
                    <Typography variant="body2" color="text.secondary">
                      No users found
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                paginatedUsers.map((user) => (
                  <TableRow key={user.userName || user.email} hover>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {user.firstName} {user.lastName}
                      </Typography>
                    </TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.mobile}</TableCell>
                    <TableCell>
                      <Chip
                        label={user.orgMaster?.orgName || "N/A"}
                        size="small"
                        variant="outlined"
                        color="primary"
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={
                          user.orgMaster?.roleGroup?.roleGroupName || "N/A"
                        }
                        size="small"
                        color="secondary"
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={user.status}
                        size="small"
                        color={
                          user.status === "registered" ? "success" : "default"
                        }
                      />
                    </TableCell>
                    <TableCell>{user.instituteId || "NA"}</TableCell>
                    <TableCell>{user.aisheId || "N/A"}</TableCell>
                    <TableCell>
                      {user.orgType === 1
                        ? "University"
                        : user.orgType === 2
                        ? "College"
                        : "N/A"}
                    </TableCell>
                    <TableCell>
                      <Tooltip title="Edit User">
                        <IconButton
                          onClick={() => handleDialogOpen(user)}
                          color="primary"
                          size="small"
                        >
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination */}
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredUsers.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          sx={{ mt: 2 }}
        />
      </Paper>

      {/* Add/Edit User Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={handleDialogClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 2 },
        }}
      >
        <DialogTitle sx={{ pb: 1 }}>
          <Typography variant="h6" component="div">
            {editMode ? "Edit User" : "Add New User"}
          </Typography>
        </DialogTitle>
        <form onSubmit={formik.handleSubmit}>
          <DialogContent>
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="firstName"
                  label="First Name"
                  value={formik.values.firstName}
                  onChange={(e) => {
                    const value = e.target.value.replace(/[^A-Za-z]/g, "");
                    formik.setFieldValue("firstName", value);
                  }}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.firstName && Boolean(formik.errors.firstName)
                  }
                  helperText={
                    formik.touched.firstName && formik.errors.firstName
                  }
                  variant="outlined"
                  inputProps={{
                    pattern: "[A-Za-z]+",
                    title: "Only letters are allowed",
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="lastName"
                  label="Last Name"
                  value={formik.values.lastName}
                  onChange={(e) => {
                    const value = e.target.value.replace(/[^A-Za-z]/g, "");
                    formik.setFieldValue("lastName", value);
                  }}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.lastName && Boolean(formik.errors.lastName)
                  }
                  helperText={formik.touched.lastName && formik.errors.lastName}
                  variant="outlined"
                  inputProps={{
                    pattern: "[A-Za-z]+",
                    title: "Only letters are allowed",
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name="email"
                  label="Email"
                  type="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.email && Boolean(formik.errors.email)}
                  helperText={formik.touched.email && formik.errors.email}
                  variant="outlined"
                  disabled={editMode}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name="mobile"
                  label="Mobile Number"
                  value={formik.values.mobile}
                  onChange={(e) => {
                    const value = e.target.value
                      .replace(/\D/g, "")
                      .slice(0, 10);
                    formik.setFieldValue("mobile", value);
                  }}
                  onBlur={formik.handleBlur}
                  error={formik.touched.mobile && Boolean(formik.errors.mobile)}
                  helperText={formik.touched.mobile && formik.errors.mobile}
                  variant="outlined"
                  inputProps={{
                    maxLength: 10,
                    pattern: "\\d{10}",
                    title: "Please enter exactly 10 digits",
                  }}
                />
              </Grid>

              {/* Organization Field */}
              <Grid item xs={12} sm={6}>
                <FormControl
                  fullWidth
                  error={formik.touched.orgId && Boolean(formik.errors.orgId)}
                >
                  <InputLabel>Organization</InputLabel>
                  <Select
                    name="orgId"
                    value={formik.values.orgId}
                    onChange={(e) => {
                      formik.setFieldValue("orgId", e.target.value);
                      fetchRoleGroupsByOrg(e.target.value);
                    }}
                    onBlur={formik.handleBlur}
                    label="Organization"
                  >
                    {organizations.map((org) => (
                      <MenuItem key={org.orgId} value={org.orgId}>
                        {org.orgName}
                      </MenuItem>
                    ))}
                  </Select>
                  {formik.touched.orgId && formik.errors.orgId && (
                    <FormHelperText>{formik.errors.orgId}</FormHelperText>
                  )}
                </FormControl>
              </Grid>

              {/* Role Group Field */}
              <Grid item xs={12} sm={6}>
                <FormControl
                  fullWidth
                  error={
                    formik.touched.roleGroupId &&
                    Boolean(formik.errors.roleGroupId)
                  }
                >
                  <InputLabel>Role Group</InputLabel>
                  <Select
                    name="roleGroupId"
                    value={formik.values.roleGroupId}
                    onChange={(e) => {
                      formik.setFieldValue("roleGroupId", e.target.value);
                      fetchRolesByGroup(e.target.value);
                    }}
                    onBlur={formik.handleBlur}
                    label="Role Group"
                    disabled={!formik.values.orgId}
                  >
                    {filteredRoleGroups.map((group) => (
                      <MenuItem
                        key={group.roleGroupId}
                        value={group.roleGroupId}
                      >
                        {group.roleGroupName}
                      </MenuItem>
                    ))}
                  </Select>
                  {formik.touched.roleGroupId && formik.errors.roleGroupId && (
                    <FormHelperText>{formik.errors.roleGroupId}</FormHelperText>
                  )}
                </FormControl>
              </Grid>

              {/* Role Field */}
              <Grid item xs={12} sm={6}>
                <FormControl
                  fullWidth
                  error={formik.touched.roleId && Boolean(formik.errors.roleId)}
                >
                  <InputLabel>Role</InputLabel>
                  <Select
                    name="roleId"
                    value={formik.values.roleId}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    label="Role"
                    disabled={!formik.values.roleGroupId}
                  >
                    {filteredRoles.map((role) => (
                      <MenuItem key={role.roleId} value={role.roleId}>
                        {role.roleName}
                      </MenuItem>
                    ))}
                  </Select>
                  {formik.touched.roleId && formik.errors.roleId && (
                    <FormHelperText>{formik.errors.roleId}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 3, pt: 2 }}>
            <Button onClick={handleDialogClose} color="inherit">
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={formik.isSubmitting}
            >
              {formik.isSubmitting ? (
                <CircularProgress size={20} />
              ) : editMode ? (
                "Update"
              ) : (
                "Create"
              )}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default ManageUser;
