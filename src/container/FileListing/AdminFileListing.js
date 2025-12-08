"use client";
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Pagination,
  CircularProgress,
  IconButton,
} from "@mui/material";
import FolderIcon from "@mui/icons-material/Folder";
import SaveIcon from "@mui/icons-material/Save";
import GroupIcon from "@mui/icons-material/Group";
import RefreshIcon from "@mui/icons-material/Refresh";
import { getFilesViewDashaboard } from "../../lib/axiosApiServices";
import UserFilesDialog from "./UserFilesDialog";

const AdminFileListing = () => {
  const [data, setData] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const pageSize = 10;

  const fetchAdminData = async (pageNo = 1) => {
    try {
      setLoading(true);
      const response = await getFilesViewDashaboard(pageNo, pageSize);
      setData(response.data);
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData(page);
  }, [page]);

  if (loading || !data) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "70vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  const { content } = data;
  const { adminResponse, totalSizeMB, totalUploadCount } = content;

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Typography variant="h5" fontWeight={600} mb={2}>
        Admin Dashboard
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Welcome back, Admin 👋
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={2} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={1}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <GroupIcon color="primary" />
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Total Users
                  </Typography>
                  <Typography variant="h6">{data.totalElement}</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={1}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <FolderIcon color="primary" />
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Total Uploads
                  </Typography>
                  <Typography variant="h6">{totalUploadCount}</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={1}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <SaveIcon color="primary" />
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Storage Used
                  </Typography>
                  <Typography variant="h6">
                    {(totalSizeMB / 1024).toFixed(2)} GB
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Table Header */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={1}
      >
        <Typography variant="subtitle1">
          Showing {adminResponse.length} of {data.totalElement} users
        </Typography>
        <IconButton onClick={() => fetchAdminData(page)} size="small">
          <RefreshIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* User Table */}
      <TableContainer component={Paper} elevation={1}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#fafafa" }}>
              <TableCell sx={{ fontWeight: 600 }}>User Name</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Total Uploads</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Storage Used</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {adminResponse.map((user, index) => (
              <TableRow key={index} hover>
                <TableCell>
                  <Typography fontWeight={500}>
                    {user.uploadedByUsername}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ display: "block" }}
                  >
                    Platform User
                  </Typography>
                </TableCell>
                <TableCell>
                  <Box display="flex" alignItems="center" gap={1}>
                    <FolderIcon fontSize="small" color="primary" />
                    <Typography variant="body2">
                      {user.totalUploadCount} files
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box display="flex" alignItems="center" gap={1}>
                    <SaveIcon fontSize="small" color="primary" />
                    <Typography variant="body2">
                      {user.totalUploadSize} MB
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Button
                    size="small"
                    variant="outlined"
                    color="primary"
                    sx={{ textTransform: "none" }}
                    onClick={() => {
                      setSelectedUser(user.uploadedByUsername);
                      setDialogOpen(true);
                      setPage(1);
                    }}
                  >
                    View Files
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Box display="flex" justifyContent="center" mt={3}>
        <Pagination
          count={data.totalPages}
          page={page}
          onChange={(e, val) => setPage(val)}
          color="primary"
        />
      </Box>

      {/* Files Dialog (Child Component) */}
      {selectedUser && (
        <UserFilesDialog
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          userId={selectedUser}
        />
      )}
    </Box>
  );
};

export default AdminFileListing;
