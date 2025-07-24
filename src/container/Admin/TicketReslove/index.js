import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Table,
  TableContainer,
  Paper,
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
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAuth } from "@/context/AuthContext";
import {
  getAdminTicketes,
  ReslovedDataAdmin,
  ReslovedTicket,
  UploadImges,
} from "@/lib/axiosApiServices";

export default function TicketPage() {
  const { userInfo } = useAuth();

  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const fileInputRef = useRef(null);
  const [ticketReslovdopen, setTicketReslovdopen] = useState(false);
  const [reslovedData, setReslovedData] = useState([]);

  const [ticketData, setTicketData] = useState([]);

  const handleOpenView = (data) => {
    setTicketReslovdopen(data);
  };

  const fetchReslovedDataAdmin = async (ticketId) => {
    try {
      const res = await ReslovedDataAdmin(ticketId);
      setReslovedData(res);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchTickets = async () => {
    try {
      const res = await getAdminTicketes(userInfo?.userId);
      setTicketData(res?.data);
    } catch (error) {
      console.error(error);
    }
  };

  const ReplayMessage = async (payload) => {
    try {
      const data = await ReslovedTicket(payload);
      fetchTickets();
    } catch (error) {
      console.error();
    }
  };

  const formik = useFormik({
    initialValues: { response: "" },
    validationSchema: Yup.object({
      response: Yup.string().required("Message is required"),
    }),
    onSubmit: (values, { resetForm }) => {
      resetForm();
      handleClose();

      const payload = {
        ticketId: selectedTicket?.ticketId,
        userId: selectedTicket?.createdByUserId,
        message: values?.response,
        isInternal: false,
        mediaIds: "",
      };
      ReplayMessage(payload);
    },
  });

  const handleFilterChange = (event) => {
    setFilter(event.target.value);
  };

  const handleReplyClick = (ticket) => {
    setSelectedTicket(ticket);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    formik.resetForm();
  };

  const handleFileChange = async (event) => {
    const file = event.currentTarget.files[0];

    const formData = new FormData();

    formData.append("file", file);
    formData.append("mediaPurpose", `ticket raise`);

    try {
      const res = await UploadImges(formData);

      formik.setFieldValue("image", res?.data?.mediaId);

      setFileUpload(true);
    } catch (error) {
      console.error(error);
    }
  };

  const filteredData =
    filter === "All"
      ? ticketData
      : ticketData.filter((row) => row.message.includes(filter));

  useEffect(() => {
    if (userInfo?.userId !== undefined) {
      fetchTickets();
    }
  }, [userInfo?.userId]);

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Ticket Dashboard
      </Typography>

      <TableContainer
        component={Paper}
        sx={{ border: 1, borderColor: "divider" }}
      >
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: "primary.main" }}>
              <TableCell
                sx={{ color: "white", borderRight: 1, borderColor: "divider" }}
              >
                S.No
              </TableCell>
              <TableCell
                sx={{ color: "white", borderRight: 1, borderColor: "divider" }}
              >
                Ticket Id
              </TableCell>
              <TableCell
                sx={{ color: "white", borderRight: 1, borderColor: "divider" }}
              >
                Category Name
              </TableCell>
              <TableCell
                sx={{ color: "white", borderRight: 1, borderColor: "divider" }}
              >
                Title
              </TableCell>
              <TableCell
                sx={{ color: "white", borderRight: 1, borderColor: "divider" }}
              >
                Subject
              </TableCell>
              <TableCell
                sx={{ color: "white", borderRight: 1, borderColor: "divider" }}
              >
                Description
              </TableCell>
              <TableCell
                sx={{ color: "white", borderRight: 1, borderColor: "divider" }}
              >
                Priority
              </TableCell>
              <TableCell sx={{ color: "white" }}>Status</TableCell>
            </TableRow>
          </TableHead>

          {ticketData?.length > 0 ? (
            <TableBody>
              {ticketData?.map((row, index) => (
                <TableRow key={row.id}>
                  <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                    {index + 1}
                  </TableCell>
                  <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                    {row.ticketId}
                  </TableCell>
                  <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                    {row.categoryName}
                  </TableCell>
                  <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                    {row.title}
                  </TableCell>
                  <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                    {row.subject}
                  </TableCell>
                  <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                    {row.description}
                  </TableCell>
                  <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                    {row.priority}
                  </TableCell>
                  <TableCell>
                    {" "}
                    {row.status == "OPEN" ? (
                      <Button
                        variant="contained"
                        size="small"
                        onClick={() => handleReplyClick(row)}
                      >
                        Reply
                      </Button>
                    ) : row.status == "CLOSED" ? (
                      <Button
                        variant="contained"
                        onClick={() => {
                          handleOpenView(true);
                          fetchReslovedDataAdmin(row.ticketId);
                        }}
                        sx={{
                          marginLeft: "5px",
                        }}
                      >
                        Resolved
                      </Button>
                    ) : null}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          ) : (
            <TableBody>
              <TableCell
                colSpan={4} // set to number of columns in your table
                align="center"
                sx={{
                  textAlign: "center",
                  verticalAlign: "middle",
                }}
              >
                No Data Found
              </TableCell>
            </TableBody>
          )}
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>Reply to {selectedTicket?.ticketId}</DialogTitle>
        <DialogContent>
          <Box mt={1}>
            <form id="reply-form" onSubmit={formik.handleSubmit}>
              <TextField
                id="response"
                name="response"
                label="Your Message"
                multiline
                rows={4}
                fullWidth
                value={formik.values.response}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.response && Boolean(formik.errors.response)
                }
                helperText={formik.touched.response && formik.errors.response}
              />
            </form>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", mt: 2 }}>
            <Button variant="outlined" component="label">
              Upload Image (optional)
              <input
                ref={fileInputRef}
                type="file"
                hidden
                accept="image/*"
                onChange={handleFileChange}
              />
            </Button>
            {formik.values.image && (
              <Button sx={{ ml: 2 }} variant="text" onClick={handlePreview}>
                Preview Image
              </Button>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="submit" form="reply-form" variant="contained">
            Send
          </Button>
        </DialogActions>
      </Dialog>

      {/* resloved data */}
      <Dialog
        open={ticketReslovdopen}
        onClose={() => handleOpenView(false)}
        maxWidth="md"
      >
        <DialogTitle>Ticket Resolved</DialogTitle>
        <DialogContent>
          <TableContainer
            component={Paper}
            sx={{ mb: 4, border: 1, borderColor: "divider" }}
          >
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "primary.main" }}>
                  <TableCell
                    sx={{
                      color: "white",
                      borderRight: 1,
                      borderColor: "divider",
                    }}
                  >
                    S.No
                  </TableCell>

                  <TableCell
                    sx={{
                      color: "white",
                      borderRight: 1,
                      borderColor: "divider",
                    }}
                  >
                    ticket Id
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "white",
                      borderRight: 1,
                      borderColor: "divider",
                    }}
                  >
                    user Id
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "white",
                      borderRight: 1,
                      borderColor: "divider",
                    }}
                  >
                    Resolved
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "white",
                      borderRight: 1,
                      borderColor: "divider",
                    }}
                  >
                    Image
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {reslovedData?.map((row, idx) => (
                  <TableRow key={row.id}>
                    <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                      {idx + 1}
                    </TableCell>
                    <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                      {row.ticketId}
                    </TableCell>
                    <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                      {row.userId}
                    </TableCell>
                    <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                      {row.message}
                    </TableCell>
                    <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                      {row.mediaIds == "" ? "NA" : <></>}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => handleOpenView(false)} variant="contained">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
