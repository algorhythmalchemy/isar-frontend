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
  Tabs,
  Tab,
  Tooltip,
  CircularProgress,
  FormHelperText,
  TableSortLabel,
  TablePagination,
  InputAdornment,
  Avatar,
  Card,
  CardHeader,
  CardContent,
  Divider,
  Badge,
  useTheme,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Search as SearchIcon,
  Person as PersonIcon,
  Business as BusinessIcon,
  Group as GroupIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
} from "@mui/icons-material";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  createUser,
  getAllUsers,
  getUsersByOrganisation,
  updateUser,
  getAllOrganisations,
  getOrganisationById,
} from "@/lib/axiosApiServices";
import { handleError, ERROR_TYPES, isErrorType } from "@/utils/errorHandler";
import { useAuth } from "@/context/AuthContext";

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
});

const statusColors = {
  registered: "success",
  pending: "warning",
  inactive: "error",
};

const ManageUser = () => {
  const theme = useTheme();
  const [users, setUsers] = useState([]);
  const [organizations, setOrganizations] = useState([]);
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
  const [filterOrg, setFilterOrg] = useState("");
  const [filteredRoles, setFilteredRoles] = useState([]);
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("firstName");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [isOrgRolesLoading, setIsOrgRolesLoading] = useState(false);
  const { roles, userInfo } = useAuth();
  const userId = userInfo?.userId?.toLowerCase();

  // Define handleSubmit first
  const handleSubmit = async (values) => {
    try {
      const payload = {
        ...values,
        mobile: values.mobile.toString(),
        updateBy: userId,
      };

      if (editMode) {
        payload.username = selectedUser.username;
        await updateUser(payload);
        showSnackbar("User updated successfully!", "success");
      } else {
        const emailExists = users.some(
          (user) => user.email.toLowerCase() === values.email.toLowerCase()
        );

        if (emailExists) {
          showSnackbar("This email is already registered", "error");
          formik.setFieldError("email", "This email is already registered");
          return;
        }

        await createUser(payload);
        showSnackbar("User created successfully!", "success");
      }

      fetchUsers();
      handleDialogClose();
    } catch (error) {
      const handledError = handleError(error, {
        context: {
          action: editMode ? "update" : "create",
          resource: "user",
        },
        includeOriginal: process.env.NODE_ENV === "development",
      });

      showSnackbar(handledError.message, handledError.severity);

      if (isErrorType(handledError, ERROR_TYPES.VALIDATION)) {
        if (error.response?.data?.errors) {
          Object.entries(error.response.data.errors).forEach(
            ([field, errorMsg]) => {
              if (field in formik.values) {
                formik.setFieldError(
                  field,
                  Array.isArray(errorMsg) ? errorMsg[0] : errorMsg
                );
              }
            }
          );
        } else if (handledError.message.toLowerCase().includes("email")) {
          formik.setFieldError("email", "This email is already registered");
        }
      } else if (isErrorType(handledError, ERROR_TYPES.AUTHENTICATION)) {
        console.warn("Authentication required - consider redirecting to login");
      } else if (isErrorType(handledError, ERROR_TYPES.AUTHORIZATION)) {
        showSnackbar(
          "You don't have permission to perform this action",
          "error"
        );
      } else if (isErrorType(handledError, ERROR_TYPES.NETWORK)) {
        console.warn("Network error - consider showing retry option");
      } else if (isErrorType(handledError, ERROR_TYPES.SERVER)) {
        console.error("Server error occurred:", handledError);
      } else if (isErrorType(handledError, ERROR_TYPES.CONFLICT)) {
        if (handledError.message.toLowerCase().includes("email")) {
          formik.setFieldError("email", "This email is already registered");
        }
      }
    }
  };

  // Now initialize formik after handleSubmit is defined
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
    onSubmit: handleSubmit, // Now this reference is valid
  });

  const handleOrgChange = async (orgId) => {
    formik.setFieldValue("orgId", orgId);

    // Only reset roleId if not in edit mode
    if (!editMode) {
      formik.setFieldValue("roleId", "");
    }

    if (!orgId) {
      formik.setFieldValue("roleGroupId", "");
      setFilteredRoles([]);
      return;
    }

    try {
      setIsOrgRolesLoading(true);
      const response = await getOrganisationById(orgId);

      if (response.data) {
        const orgData = response.data;
        formik.setFieldValue("roleGroupId", orgData.roleGroupId || "");

        if (orgData.roleList?.length > 0) {
          const roles = orgData.roleList.map((role) => ({
            roleId: role.roleId,
            roleName: role.roleName,
          }));
          setFilteredRoles(roles);

          // If in edit mode and the user's role exists in the new org's roles, keep it
          if (editMode && selectedUser) {
            const userRole = roles.find(
              (role) => role.roleId === selectedUser.roleMaster?.roleId
            );
            if (userRole) {
              formik.setFieldValue("roleId", selectedUser.roleMaster?.roleId);
            }
          }
        } else {
          setFilteredRoles([]);
        }
      }
    } catch (error) {
      console.error("Error:", error);
      showSnackbar("Failed to load organization roles", "error");
      setFilteredRoles([]);
    } finally {
      setIsOrgRolesLoading(false);
    }
  };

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

  const fetchOrganizations = async () => {
    try {
      const response = await getAllOrganisations();
      if (Array.isArray(response.data)) {
        setOrganizations(response.data);
      } else {
        setOrganizations([]);
        // showSnackbar("Invalid organizations data format", "error");
      }
    } catch (error) {
      console.error("Failed to fetch organizations:", error);
      showSnackbar(error.message || "Failed to fetch organizations", "error");
      setOrganizations([]);
    }
  };

  const handleDialogOpen = async (user = null) => {
    if (user) {
      setEditMode(true);
      setSelectedUser(user);

      console.log(user);

      // Set basic form values
      formik.setValues({
        userName: user.userName,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        mobile: user.mobile.toString(),
        orgId: user.orgMaster.orgId || "",
        roleGroupId: user.roleMaster.roleGroup.roleGroupId || "",
        roleId: user.roleMaster.roleId || "",
        roleName: user.roleMaster.roleName || "",
      });

      // If user has an orgId, load the org and roles
      if (user.orgMaster?.orgId) {
        try {
          setIsOrgRolesLoading(true);
          const response = await getOrganisationById(user.orgMaster.orgId);

          if (response.data) {
            const orgData = response.data;
            formik.setFieldValue("roleGroupId", orgData.roleGroupId || "");

            if (orgData.roleList?.length > 0) {
              const roles = orgData.roleList.map((role) => ({
                roleId: role.roleId,
                roleName: role.roleName,
              }));
              setFilteredRoles(roles);

              // Set the roleId after roles are loaded
              formik.setFieldValue("roleId", user.roleMaster?.roleId || "");
            } else {
              setFilteredRoles([]);
            }
          }
        } catch (error) {
          console.error("Error loading organization roles:", error);
          showSnackbar("Failed to load organization roles", "error");
          setFilteredRoles([]);
        } finally {
          setIsOrgRolesLoading(false);
        }
      }
    } else {
      setEditMode(false);
      setSelectedUser(null);
      formik.resetForm();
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

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setFilterOrg("");
    setSearchTerm("");
    fetchUsers();
  };

  const handleOrgFilter = (orgId) => {
    setFilterOrg(orgId);
    if (orgId) {
      fetchUsersByOrg(orgId);
    } else {
      fetchUsers();
    }
  };

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    setPage(0);
  };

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
        user.status?.toLowerCase().includes(searchLower)
      );
    });
  }, [users, searchTerm, organizations]);

  const sortedUsers = useMemo(() => {
    return [...filteredUsers].sort((a, b) => {
      let comparison = 0;
      let aValue, bValue;

      if (orderBy === "orgName") {
        const orgA = organizations.find((org) => org.orgId === a.orgId);
        const orgB = organizations.find((org) => org.orgId === b.orgId);
        aValue = orgA?.orgName || "";
        bValue = orgB?.orgName || "";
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
  }, [filteredUsers, order, orderBy, organizations]);

  const paginatedUsers = useMemo(() => {
    return sortedUsers.slice(
      page * rowsPerPage,
      page * rowsPerPage + rowsPerPage
    );
  }, [sortedUsers, page, rowsPerPage]);

  useEffect(() => {
    fetchUsers();
    fetchOrganizations();
  }, []);

  useEffect(() => {
    if (formik.values.roleGroupId) {
      formik.setFieldValue("roleId", "");
    }
  }, [formik.values.roleGroupId]);

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          component="h1"
          gutterBottom
          sx={{
            fontWeight: 700,
            color: theme.palette.primary.main,
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <PersonIcon fontSize="large" />
          User Management
        </Typography>
      </Box>

      <Card elevation={3} sx={{ mb: 3 }}>
        <CardHeader
          title="User Overview"
          subheader={`Total ${users.length} users`}
          action={
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleDialogOpen()}
              sx={{
                bgcolor: "primary.main",
                "&:hover": {
                  bgcolor: "primary.dark",
                },
              }}
            >
              New User
            </Button>
          }
        />
        <Divider />
        <CardContent>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              sx={{
                "& .MuiTabs-indicator": {
                  height: 4,
                  borderRadius: "4px 4px 0 0",
                },
              }}
            >
              <Tab
                label="All Users"
                icon={<GroupIcon />}
                iconPosition="start"
              />
              <Tab
                label="By Organization"
                icon={<BusinessIcon />}
                iconPosition="start"
              />
            </Tabs>

            <TextField
              variant="outlined"
              size="small"
              placeholder="Search users..."
              value={searchTerm}
              onChange={handleSearchChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
                sx: {
                  borderRadius: 2,
                  backgroundColor: theme.palette.background.paper,
                },
              }}
              sx={{ minWidth: 300 }}
            />
          </Box>

          {tabValue === 1 && (
            <Box sx={{ mb: 3 }}>
              <FormControl sx={{ minWidth: 250 }} size="small">
                <InputLabel>Filter by Organization</InputLabel>
                <Select
                  value={filterOrg}
                  onChange={(e) => handleOrgFilter(e.target.value)}
                  label="Filter by Organization"
                  sx={{ borderRadius: 2 }}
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

          <TableContainer
            component={Paper}
            elevation={0}
            sx={{ borderRadius: 2 }}
          >
            <Table>
              <TableHead sx={{ bgcolor: theme.palette.grey[50] }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600, width: "250px" }}>
                    <TableSortLabel
                      active={orderBy === "firstName"}
                      direction={orderBy === "firstName" ? order : "asc"}
                      onClick={() => handleRequestSort("firstName")}
                    >
                      User
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Contact</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>
                    <TableSortLabel
                      active={orderBy === "orgName"}
                      direction={orderBy === "orgName" ? order : "asc"}
                      onClick={() => handleRequestSort("orgName")}
                    >
                      Organization
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Role</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>
                    <TableSortLabel
                      active={orderBy === "status"}
                      direction={orderBy === "status" ? order : "asc"}
                      onClick={() => handleRequestSort("status")}
                    >
                      Status
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                      <CircularProgress />
                    </TableCell>
                  </TableRow>
                ) : paginatedUsers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                      <Typography variant="body2" color="text.secondary">
                        No users found
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedUsers.map((user) => (
                    <TableRow key={user.userName || user.email} hover>
                      <TableCell>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 2 }}
                        >
                          <Avatar sx={{ bgcolor: theme.palette.primary.main }}>
                            {user.firstName?.charAt(0)}
                            {user.lastName?.charAt(0)}
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle2">
                              {user.firstName} {user.lastName}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 2 }}
                        >
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              {user.email}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{user.mobile}</Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={user.orgMaster?.orgName || "N/A"}
                          size="small"
                          variant="outlined"
                          color="primary"
                          onClick={() => {}}
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={
                            user.orgMaster?.roleGroup?.roleGroupName || "N/A"
                          }
                          size="small"
                          color="secondary"
                          onClick={() => {}}
                        />
                      </TableCell>
                      <TableCell>
                        <Badge
                          color={
                            statusColors[user.status?.toLowerCase()] ||
                            "default"
                          }
                          badgeContent=" "
                          variant="dot"
                          anchorOrigin={{
                            vertical: "top",
                            horizontal: "left",
                          }}
                          sx={{ mr: 1 }}
                        />
                        <Typography variant="body2" component="span">
                          {user.status}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Tooltip title="Edit User">
                          <IconButton
                            onClick={() => handleDialogOpen(user)}
                            color="primary"
                            size="small"
                            sx={{
                              "&:hover": {
                                backgroundColor: theme.palette.primary.light,
                              },
                            }}
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>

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
        </CardContent>
      </Card>

      <Dialog
        open={dialogOpen}
        onClose={handleDialogClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: theme.shadows[10],
          },
        }}
      >
        <DialogTitle
          sx={{
            bgcolor: theme.palette.primary.main,
            color: theme.palette.common.white,
            py: 2,
          }}
        >
          <Typography variant="h6" component="div">
            {editMode ? "Edit User Details" : "Create New User"}
          </Typography>
        </DialogTitle>
        <form onSubmit={formik.handleSubmit}>
          <DialogContent sx={{ py: 3 }}>
            <Grid container spacing={3}>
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
                  size="small"
                  InputProps={{
                    sx: { borderRadius: 2 },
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
                  size="small"
                  InputProps={{
                    sx: { borderRadius: 2 },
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
                  size="small"
                  disabled={editMode}
                  InputProps={{
                    sx: { borderRadius: 2 },
                  }}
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
                  size="small"
                  InputProps={{
                    sx: { borderRadius: 2 },
                    startAdornment: (
                      <InputAdornment position="start">+91</InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl
                  fullWidth
                  size="small"
                  error={formik.touched.orgId && Boolean(formik.errors.orgId)}
                >
                  <InputLabel>Organization</InputLabel>
                  <Select
                    name="orgId"
                    value={formik.values.orgId}
                    onChange={(e) => handleOrgChange(e.target.value)}
                    onBlur={formik.handleBlur}
                    label="Organization"
                    sx={{ borderRadius: 2 }}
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

              <input
                type="hidden"
                name="roleGroupId"
                value={formik.values.roleGroupId || ""}
              />

              <Grid item xs={12} sm={6}>
                <FormControl
                  fullWidth
                  size="small"
                  error={formik.touched.roleId && Boolean(formik.errors.roleId)}
                  disabled={!formik.values.orgId || isOrgRolesLoading}
                >
                  <InputLabel>Role</InputLabel>
                  <Select
                    name="roleId"
                    value={formik.values.roleId}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    label="Role"
                    sx={{ borderRadius: 2 }}
                  >
                    <MenuItem value="" disabled>
                      {isOrgRolesLoading ? "Loading roles..." : "Select Role"}
                    </MenuItem>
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
          <DialogActions sx={{ p: 3, pt: 1 }}>
            <Button
              onClick={handleDialogClose}
              color="inherit"
              sx={{ borderRadius: 2 }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={formik.isSubmitting}
              sx={{
                borderRadius: 2,
                px: 3,
                "&:hover": {
                  bgcolor: "primary.dark",
                },
              }}
            >
              {formik.isSubmitting ? (
                <CircularProgress size={24} />
              ) : editMode ? (
                "Update User"
              ) : (
                "Create User"
              )}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          sx={{
            width: "100%",
            boxShadow: theme.shadows[3],
            borderRadius: 2,
          }}
          iconMapping={{
            success: <CheckCircleIcon fontSize="inherit" />,
            error: <CancelIcon fontSize="inherit" />,
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default ManageUser;
