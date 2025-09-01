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
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  fetchAssessorDetails,
  updateAssessorDetails,
} from "@/lib/axiosApiServices";

const Assessors = () => {
  const [users, setUsers] = useState(null);
  const [loading, setLoading] = useState(true); // loader for fetching data
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const loadUsers = () => {
    setLoading(true);
    fetchAssessorDetails()
      .then((res) => {
        setUsers(res);
      })
      .catch((err) => {
        console.log("error", err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    loadUsers();
  }, []);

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
      const payload = { userId: selectedUser.userId, ...values };
      try {
        await updateAssessorDetails(payload);
        setUsers((prev) =>
          prev.map((u) =>
            u.userId === selectedUser.userId ? { ...u, ...values } : u
          )
        );
        setOpenDialog(false);
      } catch (error) {
        console.error(error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  const handleEdit = (user) => {
    setSelectedUser(user);
    setOpenDialog(true);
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
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Mobile</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users && users?.data.length > 0 ? (
            users?.data.map((user) => (
              <TableRow key={user.userId}>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.emailId}</TableCell>
                <TableCell>{user.mobileNo}</TableCell>
                <TableCell>
                  <Button variant="contained" onClick={() => handleEdit(user)}>
                    Update
                  </Button>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={4} align="center">
                No Data Found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Update User</DialogTitle>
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

export default Assessors;
