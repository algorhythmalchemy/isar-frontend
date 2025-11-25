"use client";
import React, { useState, useEffect } from "react";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  CircularProgress,
  Box,
  Typography,
  TableContainer,
  TablePagination,
  Paper,
} from "@mui/material";

import {
  acceptCommittee,
  getCommitteeDetails,
  rejectedCommittee,
  searchCommitteeDetails,
} from "@/lib/axiosApiServices";

import CommitteeDialog from "./CommitteeDialog";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import SearchField from "@/components/SearchField";

export default function CommitteeList() {
  const [users, setUsers] = useState(null);
  const [loading, setLoading] = useState(true); // loader for fetching data
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchMode, setIsSearchMode] = useState(false);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const { notify } = useNotifier();

  const loadUsers = (pageNo = page, size = rowsPerPage) => {
    setLoading(true);
    getCommitteeDetails(pageNo, size)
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
        acceptCommittee(selectedUser?.userId)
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
        rejectedCommittee(selectedUser?.userId, { remark: remark })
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

  const handleSearch = (query) => {
    setIsSearchMode(true);
    searchCommitteeDetails(query)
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
        Committee list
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

      {/* Use the new CommitteeDialog */}
      <CommitteeDialog
        openDialog={openDialog}
        handleClose={handleClose}
        selectedUser={selectedUser}
        handleAction={handleAction}
      />
    </Box>
  );
}
