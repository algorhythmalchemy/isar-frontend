import React, { useState, useEffect } from "react";
import { getUser } from "@/lib/axiosApiServices";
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
} from "@mui/material";
import useNotifier from "@/components/NotifierProvider/useNotifier";

const Staff = () => {
  const { t } = useTranslation();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const { notify } = useNotifier();
  const [searchText, setSearchText] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);

  // Fetch user data on mount
  // useEffect(() => {
  //   const fetchUsers = async () => {
  //     setLoading(true);
  //     try {
  //       const response = await getUser(); // assuming this returns an array of users
  //       setRows(response);
  //       setFilteredRows(response);
  //     } catch (error) {
  //       notify({ message: t("Failed to fetch users"), severity: "error" });
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchUsers();
  // }, [notify, t]);

  // Filter rows on searchText change
  useEffect(() => {
    if (!searchText) {
      setFilteredRows(rows);
    } else {
      const lowercasedFilter = searchText.toLowerCase();
      const filtered = rows.filter(
        (row) =>
          row.userId.toString().toLowerCase().includes(lowercasedFilter) ||
          row.userName.toLowerCase().includes(lowercasedFilter) ||
          row.email.toLowerCase().includes(lowercasedFilter) ||
          row.groupName.toLowerCase().includes(lowercasedFilter)
      );
      setFilteredRows(filtered);
    }
  }, [searchText, rows]);

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
  };

  const handleSelect = (user) => {
    notify({
      message: `${t("Selected user")}: ${user.userName}`,
      severity: "info",
    });
  };

  const handleView = (user) => {
    // Here you could navigate to a user detail page or show a modal
    notify({
      message: `${t("Viewing user")}: ${user.userName}`,
      severity: "info",
    });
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
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>{t("User ID")}</TableCell>
              <TableCell>{t("User Name")}</TableCell>
              <TableCell>{t("Email ID")}</TableCell>
              <TableCell>{t("Group Name")}</TableCell>
              <TableCell>{t("Select")}</TableCell>
              <TableCell>{t("View")}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredRows.length > 0 ? (
              filteredRows.map((user) => (
                <TableRow key={user.userId}>
                  <TableCell>{user.userId}</TableCell>
                  <TableCell>{user.userName}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.groupName}</TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      color="primary"
                      size="small"
                      onClick={() => handleSelect(user)}
                    >
                      {t("Select")}
                    </Button>
                  </TableCell>
                  <TableCell>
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
              ))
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
    </Box>
  );
};

export default Staff;
