"use client";
import React, { useState, useEffect } from "react";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  CircularProgress,
  Box,
  Typography,
  IconButton,
  TableContainer,
  TablePagination,
  Paper,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  deleteCommitteeById,
  fetchCommitteeDetails,
  searchCommitteeRegistered,
  updateCommitteeDetails,
} from "@/lib/axiosApiServices";
import useNotifier from "@/components/NotifierProvider/useNotifier";

import CloseIcon from "@mui/icons-material/Close";
import SearchField from "@/components/SearchField";

const Committee = () => {
  const [users, setUsers] = useState(null);
  const [loading, setLoading] = useState(true); // loader for fetching data
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const { notify } = useNotifier();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchMode, setIsSearchMode] = useState(false);

  const handleSearch = (query) => {
    setIsSearchMode(true);
    searchCommitteeRegistered(query)
      .then((res) => {
        setUsers(res);
      })
      .catch((err) => {
        notify({
          message: ` ${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleClear = (e) => {
    setSearchQuery(""); // clears the input
    setPage(0);
    loadUsers(0, rowsPerPage);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const loadUsers = (pageNo, size) => {
    setLoading(true);
    fetchCommitteeDetails(pageNo, size)
      .then((res) => {
        setUsers(res);
      })
      .catch((err) => {
        notify({
          message: ` ${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        setLoading(false);
        setIsSearchMode(false);
      });
  };

  useEffect(() => {
    loadUsers(page, rowsPerPage);
  }, [page, rowsPerPage]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: selectedUser?.name || "",
      emailId: selectedUser?.emailId || "",
      mobileNo: selectedUser?.mobileNo || "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      emailId: Yup.string()
        .email("Invalid email")
        .required("Email is required"),
      mobileNo: Yup.string()
        .matches(/^\d{10}$/, "Must be 10 digits")
        .required("Mobile number is required"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      const payload = { userId: selectedUser?.userId, ...values };

      try {
        const res = await updateCommitteeDetails(payload);
        notify({
          message: res?.message || `${selectedUser?.name} Updated`,
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
        handleClose();
        loadUsers(page, rowsPerPage);
      } catch (err) {
        notify({
          message: `${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      } finally {
        setSubmitting(false);
      }
    },
  });

  // close dialog
  const handleClose = () => {
    setOpenDialog(false);
    setSelectedUser(null);
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setOpenDialog(true);
  };

  const handleDelete = (user) => {
    setLoading(true);
    deleteCommitteeById(user?.userId)
      .then((res) => {
        loadUsers(page, rowsPerPage);
        notify({
          message: res?.message || `${user?.name} Deleted`,
          variant: "warning",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      })
      .catch((err) => {
        notify({
          message: `${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h5" align="center" gutterBottom>
        {" "}
        Registered Committee list
      </Typography>
      <TableContainer component={Paper} elevation={4} sx={{ p: 1 }}>
        <SearchField
          query={searchQuery}
          onQueryChange={setSearchQuery}
          onSearch={handleSearch}
          onClear={handleClear}
        />
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Sr. No</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Mobile</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users && users?.data?.records?.length > 0 ? (
              users?.data?.records?.map((user, index) => (
                <TableRow key={user?.userId}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{user?.name}</TableCell>
                  <TableCell>{user?.emailId}</TableCell>
                  <TableCell>{user?.mobileNo}</TableCell>
                  <TableCell>
                    <Box
                      sx={{
                        display: "flex",
                        gap: 1,
                      }}
                    >
                      <Button
                        variant="contained"
                        onClick={() => handleEdit(user)}
                        size="small"
                        color="warning"
                        loading={loading}
                      >
                        Update
                      </Button>
                      <DeleteWithConfirm
                        user={user}
                        handleDelete={handleDelete}
                        loading={loading}
                      />
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No Data Found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        {users && users?.data && !isSearchMode && (
          <TablePagination
            component="div"
            count={users?.data?.totalItems || 0}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            disabled={loading}
          />
        )}
      </TableContainer>
      <Dialog open={openDialog}>
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6">
            {`(${selectedUser?.name}) `}
            Update User
          </Typography>
          <IconButton onClick={handleClose} color="error">
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <form onSubmit={formik.handleSubmit}>
          <DialogContent
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              minWidth: 400,
            }}
          >
            <TextField
              label="Name"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
            />
            <TextField
              label="Email"
              name="emailId"
              value={formik.values.emailId}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.emailId && Boolean(formik.errors.emailId)}
              helperText={formik.touched.emailId && formik.errors.emailId}
            />
            <TextField
              label="Mobile"
              name="mobileNo"
              value={formik.values.mobileNo}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.mobileNo && Boolean(formik.errors.mobileNo)}
              helperText={formik.touched.mobileNo && formik.errors.mobileNo}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
            <Button
              type="submit"
              variant="contained"
              disabled={!formik.dirty || !formik.isValid || formik.isSubmitting}
              startIcon={
                formik.isSubmitting ? (
                  <CircularProgress size={18} color="inherit" />
                ) : null
              }
            >
              {formik.isSubmitting ? "Updating..." : "Update"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default Committee;

function DeleteWithConfirm({ user, handleDelete, loading }) {
  const [openConfirm, setOpenConfirm] = useState(false);

  const handleOpen = () => setOpenConfirm(true);
  const handleClose = () => setOpenConfirm(false);

  const confirmDelete = () => {
    handleDelete(user); // your delete logic
    handleClose();
  };

  return (
    <>
      <Button
        variant="contained"
        size="small"
        color="error"
        onClick={handleOpen}
        loading={loading}
      >
        Delete
      </Button>

      <Dialog open={openConfirm} onClose={handleClose}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete <b>{user?.name}</b>?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="inherit">
            Cancel
          </Button>
          <Button onClick={confirmDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
