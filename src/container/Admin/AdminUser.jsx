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
  Grid,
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
import { useAuth } from "@/context/AuthContext";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { useTranslation } from "react-i18next";

// Styled Components
// const StyledCard = styled(Card)(({ theme }) => ({
//   borderRadius: "12px",
//   boxShadow: "0 4px 20px 0 rgba(0,0,0,0.08)",
//   transition: "transform 0.3s, box-shadow 0.3s",
//   "&:hover": {
//     transform: "translateY(-4px)",
//     boxShadow: "0 8px 24px 0 rgba(0,0,0,0.12)",
//   },
// }));

const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: "12px",
  boxShadow: "0 4px 20px 0 rgba(0,0,0,0.08)",
  transition: "transform 0.3s, box-shadow 0.3s",
  padding: theme.spacing(3), // adds 24px padding by default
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

const StatusBadge = styled(Badge)(({ theme, status }) => ({
  "& .MuiBadge-badge": {
    backgroundColor:
      status === "ACTIVE"
        ? theme.palette.success.main
        : theme.palette.error.main,
    color:
      status === "ACTIVE"
        ? theme.palette.success.main
        : theme.palette.error.main,
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
  },
}));

const statusOptions = [
  { value: "ACTIVE", label: "ACTIVE" },
  { value: "INACTIVE", label: "INACTIVE" },
];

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
    .email("Must be a valid email address")
    .required("Email is required"),
  mobile: Yup.string()
    .matches(/^[0-9]{10}$/, "Must be exactly 10 digits")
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
  const { t } = useTranslation();
  const theme = useTheme();
  const { notify } = useNotifier();
  const [users, setUsers] = useState([]);
  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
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

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      mobile: "",
      orgId: "",
      roleId: "",
      roleGroupId: "",
      status: "ACTIVE",
    },
    validationSchema: userValidationSchema,
    onSubmit: handleSubmit,
  });

  async function handleSubmit(values) {
    try {
      const payload = {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        mobile: values.mobile.toString(),
        orgId: values.orgId,
        roleId: values.roleId,
        roleGroupId: values.roleGroupId,
        status: values.status,
        updateBy: userId,
      };

      if (editMode) {
        payload.username = selectedUser.userName;
        const res = await updateUser(payload);
        notify({
          message: res?.message || "User updated successfully!",
          variant: "success",
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "right",
          },
        });
      } else {
        const emailExists = users.some(
          (user) => user.email === values.email.toLowerCase()
        );
        if (emailExists) {
          formik.setFieldError("email", "This email is already registered");
          return;
        }

        const res = await createUser({
          ...payload,
          userName: values.email,
          createdBy: userId,
        });
        notify({
          message: res?.message || "User created successfully!",
          variant: "success",
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "right",
          },
        });
      }

      fetchUsers();
      handleDialogClose();
    } catch (error) {
      notify({
        message: err?.message || "Failed to create User.",
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "right",
        },
      });
      // throw error;
    }
  }

  async function handleOrgChange(orgId) {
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
      setFilteredRoles([]);
      notify({
        message: err?.message || "Failed to load organization roles",
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "right",
        },
      });
    } finally {
      setIsOrgRolesLoading(false);
    }
  }

  async function fetchUsers() {
    setLoading(true);
    try {
      const data = await getAllUsers();
      setUsers(data || []);
    } catch (error) {
      notify({ message: "Failed to fetch users", variant: "error" });
    } finally {
      setLoading(false);
    }
  }

  async function fetchUsersByOrg(orgId) {
    if (!orgId) return;
    setLoading(true);
    try {
      const data = await getUsersByOrganisation(orgId);
      setUsers(data || []);
    } catch (error) {
      notify({
        message: "Failed to fetch users by organization",
        variant: "error",
      });
    } finally {
      setLoading(false);
    }
  }

  async function fetchOrganizations() {
    try {
      const response = await getAllOrganisations();
      setOrganizations(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      notify({ message: "Failed to fetch organizations", variant: "error" });
      setOrganizations([]);
    }
  }

  async function handleDialogOpen(user = null) {
    if (user) {
      setEditMode(true);
      setSelectedUser(user);

      // Initialize form values including roleId
      formik.setValues({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        mobile: user.mobile.toString(),
        orgId: user.orgMaster?.orgId || "",
        roleGroupId: user.roleMaster?.roleGroup?.roleGroupId || "",
        roleId: user.roleMaster?.roleId || "", // Set roleId from user data
        status: user.status,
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

              // After roles are loaded, set the roleId if it exists in the roles list
              const userRoleExists = roles.some(
                (role) => role.roleId === user.roleMaster?.roleId
              );

              if (userRoleExists) {
                formik.setFieldValue("roleId", user.roleMaster?.roleId);
              } else if (roles.length > 0) {
                // If user's role doesn't exist in the list, select the first role as default
                formik.setFieldValue("roleId", roles[0].roleId);
              }
            } else {
              setFilteredRoles([]);
            }
          }
        } catch (error) {
          notify({
            message: "Failed to load organization roles",
            variant: "error",
          });
          setFilteredRoles([]);
        } finally {
          setIsOrgRolesLoading(false);
        }
      }
    } else {
      // New user case remains the same
      setEditMode(false);
      setSelectedUser(null);
      formik.resetForm();
      setFilteredRoles([]);
    }
    setDialogOpen(true);
  }

  function handleDialogClose() {
    setDialogOpen(false);
    setEditMode(false);
    setSelectedUser(null);
    formik.resetForm();
  }

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchLower = searchTerm.toLowerCase();
      return (
        user.firstName?.toLowerCase().includes(searchLower) ||
        user.lastName?.toLowerCase().includes(searchLower) ||
        user.email?.toLowerCase().includes(searchLower) ||
        user.mobile?.toString().includes(searchTerm) ||
        organizations
          .find((org) => org.orgId === user.orgId)
          ?.orgName?.toLowerCase()
          .includes(searchLower) ||
        user.status?.toLowerCase().includes(searchLower)
      );
    });
  }, [users, searchTerm, organizations]);

  const sortedUsers = useMemo(() => {
    return [...filteredUsers].sort((a, b) => {
      const getValue = (user, field) => {
        switch (field) {
          case "name":
            return `${user.firstName} ${user.lastName}`.toLowerCase();
          case "orgName":
            return (
              organizations
                .find((org) => org.orgId === user.orgId)
                ?.orgName?.toLowerCase() || ""
            );
          case "role":
            return user.roleMaster?.roleName?.toLowerCase() || "";
          case "mobile":
            return parseInt(user.mobile, 10) || 0;
          default:
            return user[field]?.toString().toLowerCase() || "";
        }
      };

      const aValue = getValue(a, orderBy);
      const bValue = getValue(b, orderBy);

      if (aValue < bValue) return order === "asc" ? -1 : 1;
      if (aValue > bValue) return order === "asc" ? 1 : -1;
      return 0;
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
                {t("Users Directory")}
              </Typography>
              <Chip
                label={`${users.length} ${t("Users")}`}
                size="small"
                color="primary"
                variant="outlined"
              />
            </Box>
          }
          // subheader={
          //   <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
          //     <FilterListIcon color="action" fontSize="small" />
          //     <Typography variant="body2" color="text.secondary">
          //       {t("Filter and manage user accounts")}
          //     </Typography>
          //   </Box>
          // }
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
                transition: "all 0.2s ease-in-out",
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: theme.shadows[4],
                },
              }}
            >
              {t("New User")}
            </Button>
          }
          sx={{
            background: `linear-gradient(135deg, ${
              theme.palette.primary.main
            }, ${alpha(theme.palette.primary.main, 0.8)})`,
            color: "white",
            borderBottom: `1px solid ${alpha(theme.palette.common.white, 0.2)}`,
            "& .MuiTypography-root": { color: "white" },
            "& .MuiButton-root": {
              backgroundColor: theme.palette.common.white,
              color: theme.palette.primary.main,
              "&:hover": {
                backgroundColor: alpha(theme.palette.common.white, 0.9),
              },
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
              onChange={(e, newValue) => {
                setTabValue(newValue);
                setFilterOrg("");
                setSearchTerm("");
                fetchUsers();
              }}
              sx={{
                minHeight: "auto",
                "& .MuiTabs-flexContainer": { gap: 1 },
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
                label={t("All Users")}
                icon={<GroupIcon fontSize="small" />}
                iconPosition="start"
              />
              <Tab
                label={t("By Organization")}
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
                  <InputLabel>{t("Organization")}</InputLabel>
                  <Select
                    value={filterOrg}
                    onChange={(e) => {
                      setFilterOrg(e.target.value);
                      e.target.value
                        ? fetchUsersByOrg(e.target.value)
                        : fetchUsers();
                    }}
                    label="Organization"
                    sx={{ borderRadius: "12px" }}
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
                placeholder={t("Search users")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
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
                    sx: { borderRadius: "12px" },
                  },
                }}
                sx={{ width: isMobile ? "100%" : 300 }}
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
                      onClick={() => setOrderBy("name")}
                    >
                      {t("User")}
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    <TableSortLabel
                      active={orderBy === "email"}
                      direction={orderBy === "email" ? order : "asc"}
                      onClick={() => setOrderBy("email")}
                    >
                      {t("Email")}
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    <TableSortLabel
                      active={orderBy === "mobile"}
                      direction={orderBy === "mobile" ? order : "asc"}
                      onClick={() => setOrderBy("mobile")}
                    >
                      {t("Contact")}
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    <TableSortLabel
                      active={orderBy === "orgName"}
                      direction={orderBy === "orgName" ? order : "asc"}
                      onClick={() => setOrderBy("orgName")}
                    >
                      {t("Organization")}
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    <TableSortLabel
                      active={orderBy === "role"}
                      direction={orderBy === "role" ? order : "asc"}
                      onClick={() => setOrderBy("role")}
                    >
                      {t("Role")}
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    <TableSortLabel
                      active={orderBy === "status"}
                      direction={orderBy === "status" ? order : "asc"}
                      onClick={() => setOrderBy("status")}
                    >
                      {t("Status")}
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }} align="right">
                    {t("Actions")}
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
                          <Typography variant="subtitle2" fontWeight="medium">
                            {user.firstName} {user.lastName}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>+91 {user.mobile}</TableCell>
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
                          label={user.roleMaster?.roleName || "N/A"}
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
            onPageChange={(e, newPage) => setPage(newPage)}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            sx={{ mt: 2 }}
          />
        </CardContent>
      </StyledCard>

      <Dialog
        open={dialogOpen}
        onClose={handleDialogClose}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: "16px" } }}
      >
        <DialogHeader>
          {editMode ? t("Edit User Details") : t("Create New User")}
        </DialogHeader>

        <form onSubmit={formik.handleSubmit}>
          <DialogContent sx={{ py: 3, px: 3 }}>
            <Grid container spacing={3} direction="column">
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name="firstName"
                  label={t("First Name")}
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
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name="lastName"
                  label={t("Last Name")}
                  value={formik.values.lastName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.lastName && Boolean(formik.errors.lastName)
                  }
                  helperText={formik.touched.lastName && formik.errors.lastName}
                  variant="outlined"
                  size="small"
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name="email"
                  label={t("Email")}
                  type="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.email && Boolean(formik.errors.email)}
                  helperText={formik.touched.email && formik.errors.email}
                  variant="outlined"
                  size="small"
                  disabled={editMode}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name="mobile"
                  label={t("Mobile Number")}
                  value={formik.values.mobile}
                  onChange={(e) =>
                    formik.setFieldValue(
                      "mobile",
                      e.target.value.replace(/\D/g, "").slice(0, 10)
                    )
                  }
                  onBlur={formik.handleBlur}
                  error={formik.touched.mobile && Boolean(formik.errors.mobile)}
                  helperText={formik.touched.mobile && formik.errors.mobile}
                  variant="outlined"
                  size="small"
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">+91</InputAdornment>
                      ),
                    },
                  }}
                />
              </Grid>

              <Grid item xs={12}>
                <FormControl
                  fullWidth
                  size="small"
                  error={formik.touched.orgId && Boolean(formik.errors.orgId)}
                >
                  <InputLabel>{t("Organization")}</InputLabel>
                  <Select
                    name="orgId"
                    value={formik.values.orgId}
                    onChange={(e) => handleOrgChange(e.target.value)}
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

              <Grid item xs={12}>
                <FormControl
                  fullWidth
                  size="small"
                  error={formik.touched.roleId && Boolean(formik.errors.roleId)}
                  disabled={!formik.values.orgId || isOrgRolesLoading}
                >
                  <InputLabel>{t("Role")}</InputLabel>
                  <Select
                    name="roleId"
                    value={formik.values.roleId}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    label="Role"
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
                <Grid item xs={12}>
                  <FormControl
                    fullWidth
                    size="small"
                    error={
                      formik.touched.status && Boolean(formik.errors.status)
                    }
                  >
                    <InputLabel>{t("Status")}</InputLabel>
                    <Select
                      name="status"
                      value={formik.values.status}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      label="Status"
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
            <Button onClick={handleDialogClose} color="inherit">
              {t("Cancel")}
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={formik.isSubmitting}
            >
              {formik.isSubmitting ? (
                <CircularProgress size={24} color="inherit" />
              ) : editMode ? (
                t("Update User")
              ) : (
                t("Create User")
              )}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
};

export default ManageUser;
