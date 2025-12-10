import React, { useState, useEffect } from "react";
import {
  getAllUsers,
  getTicketCategory,
  getTicketRoles,
  staffCategory,
  getCategoriesWithUserId,
} from "@/lib/axiosApiServices";
import { useTranslation } from "react-i18next";
import {
  Box,
  TextField,
  Typography,
  CircularProgress,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  TablePagination,
} from "@mui/material";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { useFormik } from "formik";
import * as Yup from "yup";

const Staff = () => {
  const { t } = useTranslation();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [selectedUserEmail, setSelectedUserEmail] = useState(null);
  const [selectedUserName, setSelectedUserName] = useState(null);
  const [categories, setCategories] = useState([]);
  const [roles, setRoles] = useState([]);
  const [openSelectDialog, setOpenSelectDialog] = useState(false);
  const [openViewDialog, setOpenViewDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const { notify } = useNotifier();
  // Fetch user data on mount
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const response = await getAllUsers();
        setRows(response);
        setFilteredRows(response);
      } catch (error) {
        notify({
          message: t("Failed to fetch users"),
          severity: "error",
          variant: "error",
          anchorOrigin: { vertical: "top", horizontal: "center" },
        });
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Filter rows on searchText change
  useEffect(() => {
    if (!searchText) {
      setFilteredRows(rows);
    } else {
      const lowercasedFilter = searchText.toLowerCase();
      const filtered = rows.filter((row) => {
        const userIdStr = row.userId ? row.userId.toString().toLowerCase() : "";
        const firstNameStr = row.firstName ? row.firstName.toLowerCase() : "";
        const emailStr = row.email ? row.email.toLowerCase() : "";
        const groupNameStr = row.roleMaster?.roleGroup?.roleGroupName
          ? row.roleMaster.roleGroup.roleGroupName.toLowerCase()
          : "";

        return (
          userIdStr.includes(lowercasedFilter) ||
          firstNameStr.includes(lowercasedFilter) ||
          emailStr.includes(lowercasedFilter) ||
          groupNameStr.includes(lowercasedFilter)
        );
      });

      setFilteredRows(filtered);
      setPage(0);
    }
  }, [searchText, rows]);

  useEffect(() => {
    if (openSelectDialog) {
      (async () => {
        try {
          const categoriesResponse = await getTicketCategory();
          const rolesResponse = await getTicketRoles();
          setCategories(categoriesResponse.data || []);
          setRoles(rolesResponse.data || []);
        } catch (error) {
          notify({
            message: t("Failed to load categories or roles"),
            severity: "error",
            variant: "error",
            anchorOrigin: { vertical: "top", horizontal: "center" },
          });
        }
      })();
    }
  }, [openSelectDialog]);

  useEffect(() => {
    if (openViewDialog && selectedUserId) {
      (async () => {
        try {
          const userResponse = await getCategoriesWithUserId(selectedUserId);
          setSelectedUser(userResponse.data || null);
        } catch (error) {
          console.error("Failed to fetch categories for user:", error);
        }
      })();
    }
  }, [openViewDialog, selectedUserId]);

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
  };

  const handleSelect = (user) => {
    setSelectedUserId(user.userName);
    setSelectedUserEmail(user.email);
    setSelectedUserName(user.firstName);
    setOpenViewDialog(false);
    setOpenSelectDialog(true);
  };

  const handleView = (user) => {
    setOpenSelectDialog(false);
    setOpenViewDialog(true);
    setSelectedUser(null);
    setSelectedUserId(user.userName);
  };

  const handleClose = () => {
    setOpenSelectDialog(false);
    setOpenViewDialog(false);
    setSelectedCategory("");
    setSelectedRole("");
    setSelectedUserId(null);
    setSelectedUserName(null);
    setSelectedUserEmail(null);
    setSelectedUser(null);
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      selectedCategory: selectedCategory || "",
      selectedRole: selectedRole || "",
    },
    validationSchema: Yup.object({
      selectedCategory: Yup.string().required(t("Select a category")),
      selectedRole: Yup.string().required(t("Select a role")),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        await staffCategory({
          email: selectedUserEmail,
          name: selectedUserName,
          userId: selectedUserId,
          categoryId: values.selectedCategory,
          roleId: values.selectedRole,
          isPrimary: true,
        });
        notify({
          message: t("Staff assigned successfully"),
          severity: "success",
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "center" },
        });
        handleClose();
      } catch (error) {
        const apiMessage =
          error?.response?.data?.message ||
          error?.message ||
          t("Failed to assign staff");

        notify({
          message: apiMessage,
          severity: "error",
          variant: "error",
          anchorOrigin: { vertical: "top", horizontal: "center" },
        });
      } finally {
        setSubmitting(false);
      }
    },
  });

  // Pagination functions
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        {t("Staff Management System")}
      </Typography>
      <TextField
        label={t("Search")}
        variant="outlined"
        value={searchText}
        onChange={handleSearchChange}
        placeholder={t("Search by User ID, Name, Email or Group")}
        fullWidth
        sx={{ mb: 3, maxWidth: 400 }}
      />
      {loading ? (
        <CircularProgress />
      ) : (
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: "primary.main" }}>
              {[
                t("User ID"),
                t("User Name"),
                t("Email ID"),
                t("Group Name"),
                t("Action"),
              ].map((h) => (
                <TableCell
                  key={h}
                  sx={{
                    color: "white",
                    borderRight: 1,
                    borderColor: "divider",
                  }}
                >
                  {h}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredRows.length > 0 ? (
              filteredRows
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((user, index) => {
                  const key =
                    user.userId?.toString() ||
                    user.email ||
                    `user-row-${index}`;

                  return (
                    <TableRow key={key}>
                      <TableCell>{user.userId}</TableCell>
                      <TableCell>{user.firstName}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        {user.roleMaster?.roleGroup?.roleGroupName}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="contained"
                          color="primary"
                          size="small"
                          onClick={() => handleSelect(user)}
                          sx={{ mr: 1 }}
                        >
                          {t("Select")}
                        </Button>
                        <Button
                          key={user.id}
                          variant="outlined"
                          color="secondary"
                          size="small"
                          onClick={() => handleView(user)}
                        >
                          {t("View")}
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  {t("No users found")}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}
      {/* select Dialog */}
      <Dialog
        open={openSelectDialog}
        // onClose={handleClose}
        onClose={(event, reason) => {
          if (reason !== "backdropClick" && reason !== "escapeKeyDown") {
            handleClose(false);
          }
        }}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>{t("Assign Staff")}</DialogTitle>
        <form onSubmit={formik.handleSubmit}>
          <DialogContent>
            <TextField
              select
              fullWidth
              margin="normal"
              name="selectedCategory"
              value={formik.values.selectedCategory}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.selectedCategory &&
                Boolean(formik.errors.selectedCategory)
              }
              helperText={
                formik.touched.selectedCategory &&
                formik.errors.selectedCategory
              }
              SelectProps={{ native: true }}
            >
              <option value="">{t("Select a category")}</option>
              {categories.map((cat) => (
                <option key={cat.categoryId} value={cat.categoryId}>
                  {cat.name}
                </option>
              ))}
            </TextField>

            <TextField
              select
              fullWidth
              margin="normal"
              name="selectedRole"
              value={formik.values.selectedRole}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.selectedRole &&
                Boolean(formik.errors.selectedRole)
              }
              helperText={
                formik.touched.selectedRole && formik.errors.selectedRole
              }
              SelectProps={{ native: true }}
            >
              <option value="">{t("Select a role")}</option>
              {roles?.map((role) => (
                <option key={role.roleId} value={role.roleId}>
                  {role.roleName}
                </option>
              ))}
            </TextField>
          </DialogContent>

          <DialogActions>
            <Button onClick={handleClose}>{t("Cancel")}</Button>
            <Button
              type="submit"
              variant="contained"
              disabled={formik.isSubmitting}
            >
              {t("Submit")}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
      {/* View Dialog */}
      <Dialog
        open={openViewDialog}
        // onClose={handleClose}
        onClose={(event, reason) => {
          if (reason !== "backdropClick" && reason !== "escapeKeyDown") {
            handleClose(false);
          }
        }}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>{t("User Details")}</DialogTitle>
        <DialogContent>
          {Array.isArray(selectedUser) && selectedUser.length > 0 ? (
            <>
              <Typography variant="subtitle1" gutterBottom>
                {t("Name")}: {selectedUser[0].userName}
              </Typography>
              <Typography variant="subtitle1" gutterBottom>
                {t("Email")}: {selectedUser[0].userEmail}
              </Typography>

              <Typography variant="subtitle2" gutterBottom>
                {t("Category & Role")}
              </Typography>

              {/* Scrollable Table Wrapper */}
              <div
                style={{
                  maxHeight: 200,
                  overflowY: "auto",
                  border: "1px solid #ccc",
                  borderRadius: 4,
                }}
              >
                <Table stickyHeader>
                  <TableHead>
                    <TableRow>
                      <TableCell>{t("Category")}</TableCell>
                      <TableCell>{t("Role")}</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {selectedUser.map((assignment) => (
                      <TableRow key={assignment.assignmentId}>
                        <TableCell>{assignment.categoryName}</TableCell>
                        <TableCell>{assignment.roleName}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </>
          ) : (
            <p>{t("No user selected")}</p>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>{t("Close")}</Button>
        </DialogActions>
      </Dialog>
      {/* Pagination */}
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={filteredRows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        sx={{
          borderTop: "1px solid",
          borderColor: "divider",
        }}
      />
    </Box>
  );
};

export default Staff;
