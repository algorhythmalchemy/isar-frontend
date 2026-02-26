import React, { useEffect, useState, useCallback } from "react";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
  Paper,
  Dialog,
  DialogTitle,
  IconButton,
  DialogContent,
  CircularProgress,
} from "@mui/material";
import Box from "@mui/system/Box";
import { useDispatch, useSelector } from "react-redux";
import ClearIcon from "@mui/icons-material/Clear";
import { ViewMoreDialog } from "../ViewMentor/ViewMoreDialog";
import {
  fetchViewMore,
  ViewApprovedMentors,
  fetchMentoList,
} from "@/store/mentor/mentorThunks";
import MentorList from "../ManageMentorLlist/MentorList";

const ManageApprovedMentor = () => {
  const dispatch = useDispatch();
  const [openDialog, setOpenDialog] = useState(false);

  const { viewMentorApproved, totalItems, error } = useSelector(
    (state) => state.mentor,
  );
  const loading = useSelector((state) => state.mentor.loading);
  const laodingMentorList = useSelector(
    (state) => state.mentor.laodingMentorList,
  );
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [buttonDisable, setButtonDisable] = useState(false);

  // ✅ Fetch mentors
  useEffect(() => {
    dispatch(ViewApprovedMentors({ page, size: rowsPerPage }));
  }, [dispatch, page, rowsPerPage]);

  // ✅ Pagination handlers
  const handleChangePage = useCallback((event, newPage) => {
    setPage(newPage);
  }, []);

  const handleChangeRowsPerPage = useCallback((event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  }, []);

  const handleViewMoreData = useCallback(
    (user) => {
      dispatch(fetchViewMore(user.userId));
      setButtonDisable(true);
    },
    [dispatch],
  );

  const handleSelect = useCallback(
    async (user) => {
      setOpenDialog(true);
      await dispatch(fetchMentoList(user?.userId));
    },
    [dispatch],
  );
  console.log("laodingMentorList", laodingMentorList);
  return (
    <Box>
      <Typography variant="h5" align="center" gutterBottom>
        View Approved Mentor List
      </Typography>

      <TableContainer component={Paper} elevation={4} sx={{ p: 1 }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Sr.No</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Mobile</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  Loading...
                </TableCell>
              </TableRow>
            ) : error ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  {error}
                </TableCell>
              </TableRow>
            ) : viewMentorApproved?.records?.length > 0 ? (
              viewMentorApproved?.records.map((user, index) => (
                <TableRow key={user?.userId}>
                  <TableCell>{page * rowsPerPage + index + 1}</TableCell>
                  <TableCell>{user?.name}</TableCell>
                  <TableCell>{user?.emailId}</TableCell>
                  <TableCell>{user?.mobile}</TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                      <Button
                        variant="contained"
                        size="small"
                        onClick={() => handleViewMoreData(user)}
                      >
                        View More
                      </Button>
                      <Button
                        variant="contained"
                        size="small"
                        onClick={() => handleSelect(user)}
                      >
                        View Accepted Institute
                      </Button>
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

        <TablePagination
          component="div"
          count={totalItems}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          disabled={loading}
        />
      </TableContainer>
      <ViewMoreDialog buttonDisable={buttonDisable} />

      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        fullWidth
        maxWidth="lg"
      >
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between" }}>
          Mentor Details
          <IconButton onClick={() => setOpenDialog(false)}>
            <ClearIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers sx={{ minHeight: 400 }}>
          {laodingMentorList ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <CircularProgress />
            </Box>
          ) : (
            <MentorList />
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default React.memo(ManageApprovedMentor);
