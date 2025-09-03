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
} from "@mui/material";

import {
  acceptAssessor,
  getAssessorDetails,
  rejectedAssessor,
} from "@/lib/axiosApiServices";

import AssessorDialog from "./AssessorDialog";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import SearchField from "@/components/SearchField";

export default function AssessorsList() {
  const [users, setUsers] = useState(null);
  const [loading, setLoading] = useState(true); // loader for fetching data
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const { notify } = useNotifier();

  const loadUsers = (pageNo, size) => {
    setLoading(true);
    getAssessorDetails(pageNo, size)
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

  useEffect(() => {
    loadUsers(page, rowsPerPage);
  }, [page, rowsPerPage]);

  const handleView = (user) => {
    setSelectedUser(user);
    setOpenDialog(true);
  };

  // close dialog
  const handleClose = () => {
    setOpenDialog(false);
    setSelectedUser(null);
  };

  // called after confirm accept/reject
  const handleAction = (actionType, remark) => {
    setLoading(true);
    switch (actionType) {
      case "accepted":
        acceptAssessor(selectedUser?.userId)
          .then((res) => {
            loadUsers();
            notify({
              message: res?.message || `${selectedUser?.name} Accepted`,
              variant: "success",
              anchorOrigin: {
                vertical: "top",
                horizontal: "center",
              },
            });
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
            handleClose();
          });
        break;
      case "rejected":
        rejectedAssessor(selectedUser?.userId, { remark: remark })
          .then((res) => {
            loadUsers();
            notify({
              message: res?.message || `${selectedUser?.name} Rejected`,
              variant: "warning",
              anchorOrigin: {
                vertical: "top",
                horizontal: "center",
              },
            });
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
            handleClose();
          });
        break;

      default:
        handleClose();
        break;
    }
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
      <TableContainer>
        <SearchField onClear={() => {}} onSearch={() => {}} />
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Sr.No</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Mobile</TableCell>
              <TableCell>Status</TableCell>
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
                  <TableCell>{user?.status}</TableCell>
                  <TableCell>
                    <Button
                      color="info"
                      variant="contained"
                      onClick={() => handleView(user)}
                      size="small"
                    >
                      view
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No Data Found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        {users && users?.data && (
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

      {/* Use the new AssessorDialog */}
      <AssessorDialog
        openDialog={openDialog}
        handleClose={handleClose}
        selectedUser={selectedUser}
        handleAction={handleAction}
      />
    </Box>
  );
}
