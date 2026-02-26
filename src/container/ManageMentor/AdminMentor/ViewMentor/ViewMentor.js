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
} from "@mui/material";
import Box from "@mui/system/Box";
import { useDispatch, useSelector } from "react-redux";
import { ViewMoreDialog } from "./ViewMoreDialog";
import {
  fetchMentors,
  fetchViewMore,
} from "../../../../store/mentor/mentorThunks";

const ViewMentor = () => {
  const dispatch = useDispatch();

  const { records, totalItems, loading, error } = useSelector(
    (state) => state.mentor,
  );

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // ✅ Fetch mentors
  useEffect(() => {
    dispatch(fetchMentors({ page, size: rowsPerPage }));
  }, [dispatch, page, rowsPerPage]);

  // ✅ Pagination handlers
  const handleChangePage = useCallback((event, newPage) => {
    setPage(newPage);
  }, []);

  const handleChangeRowsPerPage = useCallback((event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  }, []);

  // ✅ View more
  const handleViewMoreData = useCallback(
    (user) => {
      dispatch(fetchViewMore(user.userId));
    },
    [dispatch],
  );

  return (
    <Box>
      <Typography variant="h5" align="center" gutterBottom>
        View Registered Mentor List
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
            ) : records.length > 0 ? (
              records.map((user, index) => (
                <TableRow key={user?.userId}>
                  <TableCell>{page * rowsPerPage + index + 1}</TableCell>
                  <TableCell>{user?.name}</TableCell>
                  <TableCell>{user?.emailId}</TableCell>
                  <TableCell>{user?.mobile}</TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => handleViewMoreData(user)}
                    >
                      View More
                    </Button>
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

      {/* Dialog */}
      <ViewMoreDialog />
    </Box>
  );
};

export default React.memo(ViewMentor);
