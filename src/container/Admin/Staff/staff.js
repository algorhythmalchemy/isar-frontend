import React, { useState, useEffect } from "react";
import {
  getAllUsers,
  getTicketCategory,
  getTicketRoles,
  staffCategory,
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
} from "@mui/material";
import useNotifier from "@/components/NotifierProvider/useNotifier";

const Staff = () => {
  const { t } = useTranslation();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);
  const [openAssignDialog, setOpenAssignDialog] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [categories, setCategories] = useState([]);
  const [roles, setRoles] = useState([]);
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
        notify({ message: t("Failed to fetch users"), severity: "error" });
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
    }
  }, [searchText, rows]);

  useEffect(() => {
    if (openAssignDialog) {
      (async () => {
        try {
          const categoriesResponse = await getTicketCategory();
          const rolesResponse = await getTicketRoles();
          setCategories(categoriesResponse.data || []); // ✅ CORRECT
          setRoles(rolesResponse.data || []); // ✅ assuming same structure
        } catch (error) {
          notify({
            message: t("Failed to load categories or roles"),
            severity: "error",
          });
        }
      })();
    }
  }, [openAssignDialog]);

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
  };

  const handleSelect = (user) => {
    setSelectedUserId(user.lastName);
    notify({
      message: `${t("Selected user")}: ${user.lastName}`,
      severity: "info",
    });
    setOpenAssignDialog(true); // <- use correct state
  };

  const handleView = (user) => {
    notify({
      message: `${t("Viewing user")}: ${user.lastName}`,
      severity: "info",
    });
  };

  const handleClose = () => {
    setOpenAssignDialog(false);
    setSelectedCategory("");
    setSelectedRole("");
    setSelectedUserId(null);
  };

  const handleSubmit = async () => {
    if (!selectedCategory || !selectedRole) {
      notify({
        message: t("Please select both category and role"),
        severity: "warning",
      });
      return;
    }

    try {
      await staffCategory({
        userId: selectedUserId,
        categoryId: selectedCategory,
        roleId: selectedRole,
        isPrimary: true,
      });
      notify({
        message: t("Staff assigned successfully"),
        severity: "success",
      });
      handleClose();
    } catch (error) {
      notify({
        message: t("Failed to assign staff"),
        severity: "error",
      });
    }
  };

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        {t("Staff Management")}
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
              filteredRows.map((user, index) => {
                const key =
                  user.userId?.toString() || user.email || `user-row-${index}`; // fallback unique key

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

      {/* Form Dialog */}
      <Dialog
        open={openAssignDialog}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>{t("Assign Staff")}</DialogTitle>
        <DialogContent>
          <TextField
            select
            fullWidth
            margin="normal"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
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
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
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
          <Button onClick={handleSubmit} variant="contained">
            {t("Submit")}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Staff;
