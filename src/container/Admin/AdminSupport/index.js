import { getSupportData, UpadateSupportAnswer } from "@/lib/axiosApiServices";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import Box from "@mui/system/Box";
import Pagination from "@mui/material/Pagination";
import React, { useEffect, useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import { useFormik } from "formik";
import TextField from "@mui/material/TextField";
import DialogActions from "@mui/material/DialogActions";
import CircularProgress from "@mui/material/CircularProgress";
import DialogContent from "@mui/material/DialogContent";
import * as Yup from "yup";
import { useAuth } from "@/context/AuthContext";
import Divider from "@mui/material/Divider";
import dayjs from "dayjs";

function AdminSupportPage() {
  const PAGE_SIZE = 10;
  const [allUserData, setAllUserData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [updateAnswerOpen, setUpdateAnswerOpen] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { userInfo } = useAuth();

  const getAllData = async (pageNumber) => {
    setIsLoading(true);
    try {
      // Assuming API returns { content: [...], totalPages: number }
      const res = await getSupportData(pageNumber, PAGE_SIZE);
      setAllUserData(res.content || []);
      setTotalPages(res.totalPages || 0);
    } catch (error) {
      console.error(error);
      setAllUserData([]);
    } finally {
      setIsLoading(false);
    }
  };

  const UpdateAnswer = async (payload) => {
    try {
      await UpadateSupportAnswer(payload);
      getAllData(1);
      setUpdateAnswerOpen(false);
      formik.resetForm();
    } catch (error) {
      console.error(error);
    }
  };

  const formik = useFormik({
    initialValues: { description: "", id: "" },
    validationSchema: Yup.object({
      description: Yup.string()
        .required("Please describe your Answer")
        .min(10, "Answer must be at least 10 characters")
        .max(1000, "Answer cannot exceed 1000 characters"),
    }),
    onSubmit: (values) => {
      const payload = {
        id: values.id,
        answer: values.description,
        answeredBy: userInfo.username,
      };
      setSubmitLoading(true);
      UpdateAnswer(payload).finally(() => setSubmitLoading(false));
    },
  });

  useEffect(() => {
    getAllData(page);
  }, [page]);

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const handleClose = (event, reason) => {
    if (reason === "backdropClick") return;
    setUpdateAnswerOpen(false);
  };

  const handleToCancel = () => {
    setUpdateAnswerOpen(false);
    formik.resetForm();
  };

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Support 24/7 Management System
      </Typography>

      <Divider />

      {isLoading ? (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="60vh"
          sx={{
            marginTop: "25px",
          }}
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
                  {[
                    "S.No",
                    "AISHE Number",
                    "Name of the Institute",
                    "Mobile Number",
                    "Email",
                    "Problem",
                    "Create Date",
                    "Answer",
                    "Answered By",
                    "Update Date",
                    "Action",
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
                {allUserData.length ? (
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
                        sx={{ borderRight: 1, borderColor: "divider" }}
                      >
                        {row.problem || "NA"}
                      </TableCell>

                      <TableCell
                        sx={{ borderRight: 1, borderColor: "divider" }}
                      >
                        {dayjs(row.createdAt).format("DD MMM YYYY, hh:mm A") ||
                          "NA"}
                      </TableCell>
                      <TableCell
                        sx={{ borderRight: 1, borderColor: "divider" }}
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
                        {row.answeredAt != null
                          ? dayjs(row.createdAt).format("DD MMM YYYY, hh:mm A")
                          : "NA"}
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
                          Update
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={9} align="center">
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
        onClose={handleClose}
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
            <Button onClick={handleToCancel} disabled={submitLoading}>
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
