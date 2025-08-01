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
  LinearProgress,
  styled,
  alpha,
  useMediaQuery,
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
  Close as CloseIcon,
  FilterList as FilterListIcon,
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

// Styled Components
const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: "12px",
  boxShadow: "0 4px 20px 0 rgba(0,0,0,0.08)",
  transition: "transform 0.3s, box-shadow 0.3s",
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: "0 8px 24px 0 rgba(0,0,0,0.12)",
  },
}));

const DialogHeader = styled(DialogTitle)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.common.white,
  padding: theme.spacing(2, 3),
  "& .MuiTypography-root": {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(1.5),
    fontWeight: 600,
  },
}));

const StatusBadge = styled(Badge)(({ theme, status }) => {
  let color;
  if (status === "ACTIVE") color = theme.palette.success.main;
  else color = theme.palette.error.main;

  return {
    "& .MuiBadge-badge": {
      backgroundColor: color,
      color: color,
      boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
    },
  };
});

const statusOptions = [
  { value: "ACTIVE", label: "ACTIVE" },
  { value: "INACTIVE", label: "INACTIVE" },
];

const statusColors = {
  ACTIVE: "success",
  INACTIVE: "error",
};

// Validation Schema
const userValidationSchema = Yup.object({
  firstName: Yup.string()
    .matches(
      /^[A-Za-z.()/',& \-\s]{5,250}$/,
      "Must be 5-250 characters long and contain only letters, spaces, and special characters (.()/',&-)"
    )
    .required("First name is required"),
  lastName: Yup.string()
    .matches(
      /^[A-Za-z.()/',& \-\s]{5,250}$/,
      "Must be 5-250 characters long and contain only letters, spaces, and special characters (.()/',&-)"
    )
    .required("Last name is required"),
  email: Yup.string()
    .matches(
      /[A-Za-z0-9\._%+\-]+@[A-Za-z0-9\.\-]+\.[A-Za-z]{2,}/,
      "Must be a valid email address (e.g., user@example.com)"
    )
    .required("Email is required"),
  mobile: Yup.string()
    .matches(/^[0-9]{10}$/, "Must be exactly 10 digits (no spaces or symbols)")
    .required("Mobile number is required"),
  orgId: Yup.number()
    .required("Organization is required")
    .min(1, "Must select a valid organization"),
  roleId: Yup.number()
    .required("Role is required")
    .min(1, "Must select a valid role"),
  status: Yup.string().required("Status is required"),
});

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
  const { userInfo } = useAuth();
  const userId = userInfo?.userId?.toLowerCase();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Add and Edit Users
  const handleSubmit = async (values) => {
    try {
      const payload = {
        ...values,
        mobile: values.mobile.toString(),
        updateBy: userId,
        status: values.status || "ACTIVE",
      };

      if (editMode) {
        payload.username = selectedUser.userName;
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

  const formik = useFormik({
    initialValues: {
      username: "",
      firstName: "",
      lastName: "",
      email: "",
      mobile: "",
      orgId: "",
      roleId: "",
      roleGroupId: "",
      status: "",
    },
    validationSchema: userValidationSchema,
    onSubmit: handleSubmit,
  });

  const handleOrgChange = async (orgId) => {
    formik.setFieldValue("orgId", orgId);
    formik.setFieldValue("roleId", "");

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
      formik.setValues({
        username: user.userName,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        mobile: user.mobile.toString(),
        orgId: user.orgMaster?.orgId || "",
        roleGroupId: user.roleMaster?.roleGroup?.roleGroupId || "",
        roleId: user.roleMaster?.roleId || "",
        status: user.status, // Ensure status is set
      });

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

      switch (orderBy) {
        case "name":
          aValue = `${a.firstName} ${a.lastName}`.toLowerCase();
          bValue = `${b.firstName} ${b.lastName}`.toLowerCase();
          break;
        case "orgName":
          const orgA = organizations.find((org) => org.orgId === a.orgId);
          const orgB = organizations.find((org) => org.orgId === b.orgId);
          aValue = orgA?.orgName?.toLowerCase() || "";
          bValue = orgB?.orgName?.toLowerCase() || "";
          break;
        case "role":
          aValue = a.roleMaster?.roleName?.toLowerCase() || "";
          bValue = b.roleMaster?.roleName?.toLowerCase() || "";
          break;
        case "mobile":
          aValue = parseInt(a.mobile, 10) || 0;
          bValue = parseInt(b.mobile, 10) || 0;
          break;
        default:
          aValue = a[orderBy]?.toString().toLowerCase() || "";
          bValue = b[orderBy]?.toString().toLowerCase() || "";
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
    <Container maxWidth="xl" sx={{ py: 1 }}>
      <StyledCard>
        <CardHeader
          title={
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Typography variant="h6" fontWeight="bold">
                User Directory
              </Typography>
              <Chip
                label={`${users.length} users`}
                size="small"
                color="primary"
                variant="outlined"
              />
            </Box>
          }
          subheader={
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
              <FilterListIcon color="action" fontSize="small" />
              <Typography variant="body2" color="text.secondary">
                Filter and manage user accounts
              </Typography>
            </Box>
          }
          action={
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleDialogOpen()}
              sx={{
                borderRadius: "12px",
                textTransform: "none",
                px: 3,
                py: 1,
              }}
            >
              New User
            </Button>
          }
          sx={{
            borderBottom: `1px solid ${theme.palette.divider}`,
            "& .MuiCardHeader-action": {
              alignSelf: "center",
              mt: 0,
            },
          }}
        />
        <Divider />
        <CardContent>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 3,
              flexDirection: isMobile ? "column" : "row",
              gap: isMobile ? 2 : 0,
            }}
          >
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              sx={{
                minHeight: "auto",
                "& .MuiTabs-flexContainer": {
                  gap: 1,
                },
                "& .MuiTab-root": {
                  minHeight: "auto",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  textTransform: "none",
                  minWidth: "auto",
                  "&.Mui-selected": {
                    backgroundColor: alpha(theme.palette.primary.main, 0.1),
                    color: theme.palette.primary.main,
                  },
                },
              }}
            >
              <Tab
                label="All Users"
                icon={<GroupIcon fontSize="small" />}
                iconPosition="start"
              />
              <Tab
                label="By Organization"
                icon={<BusinessIcon fontSize="small" />}
                iconPosition="start"
              />
            </Tabs>

            <Box
              sx={{
                display: "flex",
                gap: 2,
                width: isMobile ? "100%" : "auto",
              }}
            >
              {tabValue === 1 && (
                <FormControl sx={{ minWidth: 200 }} size="small">
                  <InputLabel>Organization</InputLabel>
                  <Select
                    value={filterOrg}
                    onChange={(e) => handleOrgFilter(e.target.value)}
                    label="Organization"
                    sx={{
                      borderRadius: "12px",
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                      },
                    }}
                  >
                    <MenuItem value="">All Organizations</MenuItem>
                    {organizations.map((org) => (
                      <MenuItem key={org.orgId} value={org.orgId}>
                        {org.orgName}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              )}

              <TextField
                variant="outlined"
                size="small"
                placeholder="Search users..."
                value={searchTerm}
                onChange={handleSearchChange}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon color="action" />
                      </InputAdornment>
                    ),
                    endAdornment: searchTerm && (
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          onClick={() => setSearchTerm("")}
                          edge="end"
                        >
                          <CloseIcon fontSize="small" />
                        </IconButton>
                      </InputAdornment>
                    ),
                    sx: {
                      borderRadius: "12px",
                      backgroundColor: theme.palette.background.paper,
                    },
                  },
                }}
                sx={{
                  width: isMobile ? "100%" : 300,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                  },
                }}
              />
            </Box>
          </Box>

          <TableContainer
            component={Paper}
            elevation={0}
            sx={{
              borderRadius: "12px",
              border: `1px solid ${theme.palette.divider}`,
              overflow: "hidden",
            }}
          >
            {loading && <LinearProgress />}
            <Table>
              <TableHead sx={{ bgcolor: theme.palette.grey[50] }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, width: "250px" }}>
                    <TableSortLabel
                      active={orderBy === "name"}
                      direction={orderBy === "name" ? order : "asc"}
                      onClick={() => handleRequestSort("name")}
                    >
                      User
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    <TableSortLabel
                      active={orderBy === "email"}
                      direction={orderBy === "email" ? order : "asc"}
                      onClick={() => handleRequestSort("email")}
                    >
                      Email
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    <TableSortLabel
                      active={orderBy === "mobile"}
                      direction={orderBy === "mobile" ? order : "asc"}
                      onClick={() => handleRequestSort("mobile")}
                    >
                      Contact
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    <TableSortLabel
                      active={orderBy === "orgName"}
                      direction={orderBy === "orgName" ? order : "asc"}
                      onClick={() => handleRequestSort("orgName")}
                    >
                      Organization
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    <TableSortLabel
                      active={orderBy === "role"}
                      direction={orderBy === "role" ? order : "asc"}
                      onClick={() => handleRequestSort("role")}
                    >
                      Role
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    <TableSortLabel
                      active={orderBy === "status"}
                      direction={orderBy === "status" ? order : "asc"}
                      onClick={() => handleRequestSort("status")}
                    >
                      Status
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }} align="right">
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                      <CircularProgress />
                      <Typography variant="body2" sx={{ mt: 2 }}>
                        Loading users...
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : paginatedUsers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 1,
                        }}
                      >
                        <PersonIcon
                          color="disabled"
                          sx={{ fontSize: 60, opacity: 0.5 }}
                        />
                        <Typography variant="h6" color="text.secondary">
                          No users found
                        </Typography>
                        {searchTerm && (
                          <Button
                            variant="outlined"
                            color="primary"
                            onClick={() => setSearchTerm("")}
                            startIcon={<CloseIcon />}
                            size="small"
                          >
                            Clear search
                          </Button>
                        )}
                      </Box>
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedUsers.map((user) => (
                    <TableRow key={user.userName || user.email} hover>
                      <TableCell>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 2 }}
                        >
                          <Avatar
                            sx={{
                              bgcolor: theme.palette.primary.main,
                              width: 40,
                              height: 40,
                            }}
                          >
                            {user.firstName?.charAt(0)}
                            {user.lastName?.charAt(0)}
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle2" fontWeight="medium">
                              {user.firstName} {user.lastName}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{user.email}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          +91 {user.mobile}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={user.orgMaster?.orgName || "N/A"}
                          size="small"
                          variant="outlined"
                          color="primary"
                          sx={{ borderRadius: "15px" }}
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={
                            user.roleMaster?.roleName ||
                            user.orgMaster?.roleGroup?.roleGroupName ||
                            "N/A"
                          }
                          size="small"
                          color="secondary"
                          sx={{ borderRadius: "15px" }}
                        />
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          <StatusBadge
                            status={user.status}
                            badgeContent=" "
                            variant="dot"
                            anchorOrigin={{
                              vertical: "middle",
                              horizontal: "left",
                            }}
                            sx={{ mr: 1.5 }}
                          />
                          <Typography
                            variant="body2"
                            color={
                              user.status === "ACTIVE"
                                ? "success.main"
                                : "error.main"
                            }
                          >
                            {user.status}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell align="right">
                        <Tooltip title="Edit User">
                          <IconButton
                            onClick={() => handleDialogOpen(user)}
                            color="primary"
                            size="small"
                            sx={{
                              "&:hover": {
                                backgroundColor: alpha(
                                  theme.palette.primary.main,
                                  0.1
                                ),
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
            sx={{
              mt: 2,
              "& .MuiTablePagination-toolbar": {
                paddingLeft: 0,
              },
            }}
          />
        </CardContent>
      </StyledCard>

      <Dialog
        open={dialogOpen}
        onClose={handleDialogClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "16px",
            boxShadow: theme.shadows[10],
            overflow: "hidden",
          },
        }}
      >
        <DialogHeader>
          <PersonIcon />
          {editMode ? "Edit User Details" : "Create New User"}
        </DialogHeader>

        <form onSubmit={formik.handleSubmit}>
          <DialogContent sx={{ py: 3, px: 3 }}>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <TextField
                  fullWidth
                  name="firstName"
                  label="First Name"
                  value={formik.values.firstName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.firstName && Boolean(formik.errors.firstName)
                  }
                  helperText={
                    formik.touched.firstName && formik.errors.firstName
                  }
                  variant="outlined"
                  size="small"
                  slotProps={{
                    input: {
                      sx: { borderRadius: "12px" },
                    },
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <TextField
                  fullWidth
                  name="lastName"
                  label="Last Name"
                  value={formik.values.lastName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.lastName && Boolean(formik.errors.lastName)
                  }
                  helperText={formik.touched.lastName && formik.errors.lastName}
                  variant="outlined"
                  size="small"
                  slotProps={{
                    input: {
                      sx: { borderRadius: "12px" },
                    },
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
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
                  slotProps={{
                    input: {
                      sx: { borderRadius: "12px" },
                    },
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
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
                  slotProps={{
                    input: {
                      sx: { borderRadius: "12px" },
                      startAdornment: (
                        <InputAdornment position="start">+91</InputAdornment>
                      ),
                    },
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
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
                    sx={{
                      borderRadius: "12px",
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                      },
                    }}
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
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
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
                    sx={{
                      borderRadius: "12px",
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                      },
                    }}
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

              {editMode && (
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <FormControl
                    fullWidth
                    size="small"
                    error={
                      formik.touched.status && Boolean(formik.errors.status)
                    }
                  >
                    <InputLabel>Status</InputLabel>
                    <Select
                      name="status"
                      value={formik.values.status}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      label="Status"
                      sx={{
                        borderRadius: "12px",
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "12px",
                        },
                      }}
                    >
                      {statusOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                            }}
                          >
                            {option.value === "ACTIVE" ? (
                              <CheckCircleIcon
                                color="success"
                                fontSize="small"
                              />
                            ) : (
                              <CancelIcon color="error" fontSize="small" />
                            )}
                            {option.label}
                          </Box>
                        </MenuItem>
                      ))}
                    </Select>
                    {formik.touched.status && formik.errors.status && (
                      <FormHelperText>{formik.errors.status}</FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              )}
            </Grid>
          </DialogContent>

          <DialogActions sx={{ p: 3, pt: 1 }}>
            <Button
              onClick={handleDialogClose}
              color="inherit"
              sx={{
                borderRadius: "12px",
                px: 3,
                textTransform: "none",
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={formik.isSubmitting}
              sx={{
                borderRadius: "12px",
                px: 3,
                textTransform: "none",
                "&:hover": {
                  bgcolor: "primary.dark",
                },
              }}
            >
              {formik.isSubmitting ? (
                <CircularProgress size={24} color="inherit" />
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
            borderRadius: "12px",
            alignItems: "center",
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
