import React, { useEffect, useState, useMemo } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Grid,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  TableSortLabel,
  TablePagination,
  ListItem,
  ListItemText,
} from "@mui/material";
import { styled, useTheme } from "@mui/system";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import {
  getUserInfo,
  getOrganisationById,
  getListOfAllUsers,
  createUser,
} from "@/lib/axiosApiServices";
import { useAuth } from "@/context/AuthContext";

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: theme.shape.borderRadius * 2,
  boxShadow: theme.shadows[3],
  background: theme.palette.background.paper,
}));

export default function TeamLeadUsersPage() {
  const theme = useTheme();
  const { userInfo } = useAuth();
  const userId = userInfo?.userId?.toLowerCase();
  const [orgOptions, setOrgOptions] = useState([]);
  const [assignedInstitutes, setAssignedInstitutes] = useState([]);
  const [newUserId, setNewUserId] = useState(null);
  const [userOrgId, setUserOrgId] = useState(null);
  const [defaultRoleGroupId, setDefaultRoleGroupId] = useState(null);
  const [defaultRoleId, setDefaultRoleId] = useState(null);
  const [defaultRoleGroupName, setDefaultRoleGroupName] = useState("");
  const [roleList, setRoleList] = useState([]);
  const [reviewers, setReviewers] = useState([]);
  // State for search, sorting, and pagination
  const [searchTerm, setSearchTerm] = useState("");
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("userId");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleSort = (column) => {
    const isAsc = orderBy === column && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(column);
  };

  // Filter data
  const filteredData = useMemo(() => {
    return reviewers.filter(
      (lead) =>
        lead.userId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.mobile?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [reviewers, searchTerm]);

  // Sort data
  const sortedData = useMemo(() => {
    return [...filteredData].sort((a, b) => {
      if (a[orderBy] < b[orderBy]) return order === "asc" ? -1 : 1;
      if (a[orderBy] > b[orderBy]) return order === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredData, order, orderBy]);

  // Paginate data
  const paginatedData = useMemo(() => {
    const start = page * rowsPerPage;
    return sortedData.slice(start, start + rowsPerPage);
  }, [sortedData, page, rowsPerPage]);
  const { notify } = useNotifier();

  const validationSchema = Yup.object({
    firstName: Yup.string()
      .matches(/^[A-Za-z\s]+$/, "First name must only contain letters")
      .min(2, "First name must be at least 2 characters")
      .max(50, "First name must be at most 50 characters")
      .required("First name is required"),

    lastName: Yup.string()
      .matches(/^[A-Za-z\s]+$/, "Last name must only contain letters")
      .min(2, "Last name must be at least 2 characters")
      .max(50, "Last name must be at most 50 characters")
      .required("Last name is required"),

    email: Yup.string()
      .email("Invalid email format")
      .max(100, "Email must be at most 100 characters")
      .required("Email is required"),

    mobile: Yup.string()
      .matches(/^[0-9]+$/, "Mobile number must contain digits only")
      .matches(/^[6-9][0-9]{9}$/, "Mobile must be a valid 10-digit number")
      .required("Mobile is required"),
  });

  // Fetch organisation info & roles
  useEffect(() => {
    (async () => {
      try {
        const userData = await getUserInfo();
        const orgId = userData?.data?.orgId;
        setUserOrgId(orgId);

        if (!orgId) throw new Error("No organisation ID found");

        const orgDataRes = await getOrganisationById(orgId);
        const orgData = orgDataRes?.data;
        setOrgOptions([orgData]);
        setRoleList(orgData?.roleList || []);

        const defaultRole =
          orgData?.roleList?.find((r) => r.roleName === "reviewer") ||
          orgData?.roleList?.[0];

        setDefaultRoleId(defaultRole?.roleId || "");
        setDefaultRoleGroupId(defaultRole?.roleGroup?.roleGroupId || "");
        setDefaultRoleGroupName(defaultRole?.roleGroup?.roleGroupName || "N/A");
      } catch (err) {
        console.error(err);
        setOrgOptions([]);
      }
    })();
  }, []);

  // Fetch Reviewer only when orgId is available
  useEffect(() => {
    if (!userOrgId) return;
    (async () => {
      try {
        const leads = await getListOfAllUsers(userOrgId, userId);
        setReviewers(leads.data || []);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [userOrgId, userId, newUserId]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      mobile: "",
      updateBy: userId || "",
      orgId: userOrgId || "",
      roleGroupId: defaultRoleGroupId || "",
      roleId: defaultRoleId || "",
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const payload = {
          ...values,
          orgId: userOrgId,
          roleGroupId: defaultRoleGroupId,
        };

        const createdUser = await createUser(payload);
        setNewUserId(createdUser?.id);
        notify({
          message: createdUser?.message || "Reviewer created successfully!",
          variant: "success",
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "right",
          },
        });
        resetForm();
      } catch (error) {
        console.error(error);
        notify({
          message: error?.message || "Error creating Reviewer",
          variant: "error",
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "right",
          },
        });
      }
    },
  });

  const handleCheckAssignments = async () => {
    if (!newUserId) return;
    try {
      const institutes = await getListOfAllUsers(userOrgId, newUserId);
      setAssignedInstitutes(institutes || []);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box>
      <Grid container spacing={2} sx={{ py: 1 }}>
        {/* Create Reviewer */}
        <Grid size={{ xs: 12, md: 4, sm: 6 }}>
          <Container maxWidth="sm">
            <StyledPaper>
              <Typography
                variant="h5"
                align="center"
                gutterBottom
                fontWeight={600}
              >
                Create Reviewer
              </Typography>
              <Box component="form" noValidate onSubmit={formik.handleSubmit}>
                <Grid container spacing={3}>
                  {["first Name", "last Name", "email", "mobile"].map(
                    (field) => (
                      <Grid key={field} size={{ xs: 12 }}>
                        <TextField
                          fullWidth
                          id={field}
                          name={field}
                          label={field.replace(/^\w/, (c) => c.toUpperCase())}
                          value={formik.values[field]}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={
                            formik.touched[field] &&
                            Boolean(formik.errors[field])
                          }
                          helperText={
                            formik.touched[field] && formik.errors[field]
                          }
                        />
                      </Grid>
                    )
                  )}

                  {/* Organisation */}
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      label="Organisation"
                      value={orgOptions.length ? orgOptions[0]?.orgName : ""}
                      disabled
                    />
                  </Grid>

                  {/* Role Group */}
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      label="Role Group"
                      value={defaultRoleGroupName}
                      disabled
                    />
                  </Grid>

                  {/* Role */}
                  <Grid size={{ xs: 12 }}>
                    <FormControl fullWidth>
                      <InputLabel id="roleId-label">Role</InputLabel>
                      <Select
                        labelId="roleId-label"
                        id="roleId"
                        name="roleId"
                        value={formik.values.roleId || defaultRoleId || ""}
                        onChange={(e) =>
                          formik.setFieldValue("roleId", e.target.value)
                        }
                      >
                        {roleList.map((role) => (
                          <MenuItem key={role.roleId} value={role.roleId}>
                            {role.roleName}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Submit */}
                  <Grid size={{ xs: 12 }}>
                    <Button
                      variant="contained"
                      fullWidth
                      type="submit"
                      sx={{
                        background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.primary.light})`,
                        py: 1.2,
                        fontWeight: "bold",
                        textTransform: "none",
                      }}
                    >
                      Create Reviewer
                    </Button>
                  </Grid>
                </Grid>
              </Box>

              {newUserId && (
                <>
                  <Box mt={4}>
                    <Button
                      variant="outlined"
                      fullWidth
                      onClick={handleCheckAssignments}
                    >
                      Check Assigned Institutes
                    </Button>
                  </Box>
                  <List>
                    {assignedInstitutes.map((inst) => (
                      <ListItem key={inst.id}>
                        <ListItemText primary={inst.name} />
                      </ListItem>
                    ))}
                  </List>
                </>
              )}
            </StyledPaper>
          </Container>
        </Grid>

        {/* Reviewers List */}
        <Grid size={{ xs: 12, md: 8, sm: 6 }}>
          <StyledPaper>
            <Typography
              variant="h5"
              align="center"
              gutterBottom
              fontWeight={600}
            >
              List of Reviewers
            </Typography>

            {/* Search Box */}
            <Box sx={{ mb: 2 }}>
              <TextField
                fullWidth
                variant="outlined"
                size="small"
                placeholder="Search by User ID or Mobile..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Box>

            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    {["userId", "mobile"].map((col) => (
                      <TableCell key={col}>
                        <TableSortLabel
                          active={orderBy === col}
                          direction={orderBy === col ? order : "asc"}
                          onClick={() => handleSort(col)}
                        >
                          <strong>
                            {col === "userId" ? "User ID" : "Mobile"}
                          </strong>
                        </TableSortLabel>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedData.map((lead) => (
                    <TableRow key={lead.id}>
                      <TableCell>{lead.userId || ""}</TableCell>
                      <TableCell>{lead.mobile || ""}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            {/* Pagination */}
            <TablePagination
              component="div"
              count={filteredData.length}
              page={page}
              onPageChange={(e, newPage) => setPage(newPage)}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(parseInt(e.target.value, 10));
                setPage(0);
              }}
            />
          </StyledPaper>
        </Grid>
      </Grid>
    </Box>
  );
}
