import React, { useEffect, useState, useCallback } from "react";
import {
  getSupportData,
  UpadateSupportAnswer,
  getHelpRequestsCount,
  getSupportDataStatus,
} from "@/lib/axiosApiServices";
import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Box,
  Pagination,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  CircularProgress,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAuth } from "@/context/AuthContext";
import dayjs from "dayjs";

// --- Constants (Moved outside component to prevent re-creation) ---
const PAGE_SIZE = 10;

const VALIDATION_SCHEMA = Yup.object({
  description: Yup.string()
    .required("Please describe your Answer")
    .min(10, "Answer must be at least 10 characters")
    .max(1000, "Answer cannot exceed 1000 characters"),
});

const API_STATUS_MAP = {
  PENDING: "unanswered",
  CLOSED: "answered",
};

const TABLE_HEADERS = [
  { label: "S.No", width: "50px" },
  { label: "AISHE Number", width: "100px" },
  { label: "Name of the Institute", width: "150px" },
  { label: "Mobile Number", width: "120px" },
  { label: "Email", width: "150px" },
  { label: "Problem", width: "250px" },
  { label: "Create Date", width: "120px" },
  { label: "Answer", width: "250px" },
  { label: "Answered By", width: "120px" },
  { label: "Update Date", width: "120px" },
  { label: "Action", width: "100px" },
];

function AdminSupportPage() {
  const { userInfo } = useAuth();

  // State
  const [allUserData, setAllUserData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [updateAnswerOpen, setUpdateAnswerOpen] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [counts, setCounts] = useState({ all: 0, pending: 0, closed: 0 });

  // --- API Handlers ---

  const fetchCounts = useCallback(async () => {
    try {
      const res = await getHelpRequestsCount();
      setCounts({
        all: res?.total || 0,
        pending: res?.unanswered || 0,
        closed: res?.answered || 0,
      });
    } catch (error) {
      console.error("Error fetching counts:", error);
    }
  }, []);

  const getAllData = useCallback(async (pageNumber, currentStatus) => {
    setIsLoading(true);
    try {
      let res;

      if (currentStatus === "ALL") {
        res = await getSupportData(pageNumber, PAGE_SIZE);
      } else {
        // Map "PENDING" -> "unanswered", "CLOSED" -> "answered"
        const apiStatus = API_STATUS_MAP[currentStatus] || currentStatus;
        res = await getSupportDataStatus(pageNumber, PAGE_SIZE, apiStatus);
      }

      setAllUserData(res?.content || []);
      setTotalPages(res?.totalPages || 0);
    } catch (error) {
      console.error("Error fetching data:", error);
      setAllUserData([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleUpdateAnswer = async (payload) => {
    try {
      await UpadateSupportAnswer(payload);
      // Refresh Data and Counts
      getAllData(page, statusFilter);
      fetchCounts();
      setUpdateAnswerOpen(false);
      formik.resetForm();
    } catch (error) {
      console.error(error);
    }
  };

  // --- Formik ---
  const formik = useFormik({
    initialValues: { description: "", id: "" },
    validationSchema: VALIDATION_SCHEMA,
    onSubmit: (values) => {
      const payload = {
        id: values.id,
        answer: values.description,
        answeredBy: userInfo?.username,
      };
      setSubmitLoading(true);
      handleUpdateAnswer(payload).finally(() => setSubmitLoading(false));
    },
  });

  // --- Effects ---
  useEffect(() => {
    fetchCounts();
  }, [fetchCounts]);

  useEffect(() => {
    getAllData(page, statusFilter);
  }, [page, statusFilter, getAllData]);

  // --- Event Handlers ---
  const handlePageChange = (event, value) => setPage(value);

  const handleFilterChange = (event) => {
    setStatusFilter(event.target.value);
    setPage(1);
  };

  const handleCloseDialog = (event, reason) => {
    if (reason === "backdropClick") return;
    setUpdateAnswerOpen(false);
  };

  const handleCancelDialog = () => {
    setUpdateAnswerOpen(false);
    formik.resetForm();
  };

  // Helper for Date Formatting
  const formatDate = (date) =>
    date ? dayjs(date).format("DD MMM YYYY, hh:mm A") : "NA";

  return (
    <Box p={3}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Typography variant="h4" gutterBottom>
          Support 24/7 Management System
        </Typography>
        <Box sx={{ minWidth: 200 }}>
          <FormControl fullWidth size="small">
            <InputLabel id="status-filter-label">Filter Status</InputLabel>
            <Select
              labelId="status-filter-label"
              id="status-filter"
              value={statusFilter}
              label="Filter Status"
              onChange={handleFilterChange}
            >
              <MenuItem value="ALL">
                All <b>({counts.all})</b>
              </MenuItem>
              <MenuItem value="PENDING">
                Pending <b>({counts.pending})</b>
              </MenuItem>
              <MenuItem value="CLOSED">
                Answered <b>({counts.closed})</b>
              </MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>

      <Divider />

      {isLoading ? (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="60vh"
          sx={{ marginTop: "25px" }}
        >
          <CircularProgress />
        </Box>
      ) : (
        <>
          <TableContainer
            component={Paper}
            sx={{ border: 1, borderColor: "divider", marginTop: "25px" }}
          >
            <Table sx={{ minWidth: 650 }}>
              <TableHead>
                <TableRow sx={{ backgroundColor: "primary.main" }}>
                  {TABLE_HEADERS.map((h) => (
                    <TableCell
                      key={h.label}
                      sx={{
                        color: "white",
                        borderRight: 1,
                        borderColor: "divider",
                        width: h.width,
                        minWidth: h.width,
                      }}
                    >
                      {h.label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {allUserData.length > 0 ? (
                  allUserData.map((row, idx) => (
                    <TableRow key={row.id}>
                      <TableCell
                        sx={{ borderRight: 1, borderColor: "divider" }}
                      >
                        {(page - 1) * PAGE_SIZE + idx + 1}
                      </TableCell>
                      <TableCell
                        sx={{ borderRight: 1, borderColor: "divider" }}
                      >
                        {row.aisheId}
                      </TableCell>
                      <TableCell
                        sx={{ borderRight: 1, borderColor: "divider" }}
                      >
                        {row.name}
                      </TableCell>
                      <TableCell
                        sx={{ borderRight: 1, borderColor: "divider" }}
                      >
                        {row.mobileNumber || "NA"}
                      </TableCell>
                      <TableCell
                        sx={{ borderRight: 1, borderColor: "divider" }}
                      >
                        {row.email || "NA"}
                      </TableCell>
                      <TableCell
                        sx={{
                          borderRight: 1,
                          borderColor: "divider",
                          maxWidth: "250px",
                          whiteSpace: "normal",
                          wordWrap: "break-word",
                        }}
                      >
                        {row.problem || "NA"}
                      </TableCell>

                      <TableCell
                        sx={{ borderRight: 1, borderColor: "divider" }}
                      >
                        {formatDate(row.createdAt)}
                      </TableCell>
                      <TableCell
                        sx={{
                          borderRight: 1,
                          borderColor: "divider",
                          maxWidth: "250px",
                          whiteSpace: "normal",
                          wordWrap: "break-word",
                        }}
                      >
                        {row.answer || "Not Answered"}
                      </TableCell>
                      <TableCell
                        sx={{ borderRight: 1, borderColor: "divider" }}
                      >
                        {row.answeredBy || "NA"}
                      </TableCell>
                      <TableCell
                        sx={{ borderRight: 1, borderColor: "divider" }}
                      >
                        {row.answeredAt ? formatDate(row.createdAt) : "NA"}
                      </TableCell>
                      <TableCell
                        sx={{ borderRight: 1, borderColor: "divider" }}
                      >
                        <Button
                          color="error"
                          variant="contained"
                          onClick={() => {
                            formik.setFieldValue("id", row.id);
                            setUpdateAnswerOpen(true);
                          }}
                          disabled={row.status !== "PENDING"}
                        >
                          Reply
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={11} align="center">
                      No Data Found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {totalPages > 1 && (
            <Box display="flex" justifyContent="center" mt={2}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={handlePageChange}
                color="primary"
              />
            </Box>
          )}
        </>
      )}

      <Dialog
        open={updateAnswerOpen}
        onClose={handleCloseDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Answer Support</DialogTitle>
        <form onSubmit={formik.handleSubmit}>
          <DialogContent>
            <TextField
              fullWidth
              margin="dense"
              id="description"
              name="description"
              label="Describe your Answer"
              multiline
              rows={4}
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={Boolean(
                formik.touched.description && formik.errors.description
              )}
              helperText={
                formik.touched.description && formik.errors.description
              }
            />
          </DialogContent>

          <DialogActions>
            <Button onClick={handleCancelDialog} disabled={submitLoading}>
              Cancel
            </Button>
            <Button type="submit" variant="contained">
              {submitLoading ? (
                <CircularProgress sx={{ color: "white" }} size={20} />
              ) : (
                "Submit"
              )}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}

export default AdminSupportPage;
