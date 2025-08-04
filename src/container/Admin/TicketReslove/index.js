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
  UploadImges,
  PreviewFile,
  ReplayMeassageTicket,
  GetReplayDataAdmin,
} from "@/lib/axiosApiServices";
import AdminReplyDialog from "./AdminReplyDialog";

export default function TicketPage() {
  const { userInfo } = useAuth();

  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [ticketReslovdopen, setTicketReslovdopen] = useState(false);
  const [reslovedData, setReslovedData] = useState([]);
  const [ticketData, setTicketData] = useState([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [seeImage, setSeeImage] = useState("");
  const fileInputRef = useRef(null);
  const [replayData, setReplayData] = useState([]);

  const handleOpenView = (data) => {
    setTicketReslovdopen(data);
  };

  const fetchReslovedDataAdmin = async (ticketId) => {
    try {
      const res = await ReslovedDataAdmin(ticketId);
      setReslovedData(res);
      setTicketReslovdopen(true);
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
      await ReplayMeassageTicket(payload);
      fetchTickets();
    } catch (error) {
      console.error(error);
    }
  };

  // New: Preview existing description image
  const handlePreview = async (e, mediaId) => {
    e.preventDefault();
    try {
      const result = await PreviewFile(String(mediaId));
      if (result instanceof Blob) {
        const url = URL.createObjectURL(result);
        setSeeImage(url);
      }
      setPreviewOpen(true);
    } catch (err) {
      setPreviewOpen(true);
    }
  };

  // New: file upload for reply
  const handleFileChange = async (event) => {
    const file = event.currentTarget.files[0];
    const formData = new FormData();
    formData.append("file", file);
    formData.append("mediaPurpose", `ticket_response`);
    try {
      const res = await UploadImges(formData);
      formik.setFieldValue("image", res?.data?.mediaId);
    } catch (error) {
      console.error(error);
    }
  };

  const formik = useFormik({
    initialValues: { response: "", image: null },
    validationSchema: Yup.object({
      response: Yup.string().required("Message is required"),
    }),
    onSubmit: (values, { resetForm }) => {
      const payload = {
        ticketId: selectedTicket?.ticketId,
        userId: selectedTicket?.createdByUserId,
        message: values.response,
        isInternal: false,
        mediaIds: values.image ? [values.image] : [],
      };
      ReplayMessage(payload);
      resetForm();
      setOpen(false);
    },
  });

  const handleFilterChange = (e) => setFilter(e.target.value);

  const handleReplyClick = async (ticket) => {
    try {
      const res = await GetReplayDataAdmin(ticket?.ticketId);
      setReplayData(res?.data);
    } catch (error) {
      console.error(error);
    }
    setSelectedTicket(ticket);
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
    formik.resetForm();
  };

  useEffect(() => {
    if (userInfo?.userId) fetchTickets();
  }, [userInfo?.userId]);

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Issue Management System
      </Typography>
      <TableContainer
        component={Paper}
        sx={{ border: 1, borderColor: "divider" }}
      >
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: "primary.main" }}>
              {[
                "S.No",
                // "Ticket Id",
                "Category",
                "Title",
                "Subject",
                "Description",
                "Image",
                "Priority",
                "Status",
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
            {ticketData.length > 0 ? (
              ticketData.map((row, idx) => (
                <TableRow key={row.id}>
                  <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                    {idx + 1}
                  </TableCell>
                  {/* <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                    {row.ticketId}
                  </TableCell> */}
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
                    {row.mediaIds?.length > 0 ? (
                      <Button
                        size="small"
                        sx={{ ml: 1 }}
                        onClick={(e) =>
                          handlePreview(
                            e,
                            row.mediaIds[row.mediaIds.length - 1]
                          )
                        }
                      >
                        View Image
                      </Button>
                    ) : (
                      "NA"
                    )}
                  </TableCell>

                  <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                    {row.priority}
                  </TableCell>
                  <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                    {row.status}
                  </TableCell>
                  <TableCell>
                    {row.status === "OPEN" ? (
                      <Button
                        size="small"
                        onClick={() => handleReplyClick(row)}
                      >
                        Reply
                      </Button>
                    ) : (
                      <Button
                        size="small"
                        onClick={() => fetchReslovedDataAdmin(row.ticketId)}
                      >
                        Resolved
                      </Button>
                    )}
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

      <AdminReplyDialog
        open={open}
        handleToCloseReplay={handleClose}
        data={replayData}
      />

      {/* Reply Dialog */}
      {/* <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>Reply to {selectedTicket?.ticketId}</DialogTitle>
        <DialogContent>
          <Box
            component="form"
            onSubmit={formik.handleSubmit}
            noValidate
            sx={{ mt: 1 }}
          >
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Your Message"
              name="response"
              value={formik.values.response}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.response && Boolean(formik.errors.response)}
              helperText={formik.touched.response && formik.errors.response}
              sx={{ mb: 2 }}
            />
            <Box sx={{ display: "flex", alignItems: "center" }}>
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
                <Button
                  sx={{ ml: 2 }}
                  onClick={(e) => handlePreview(e, formik.values.image)}
                >
                  Preview Image
                </Button>
              )}
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={formik.handleSubmit} variant="contained">
            Send
          </Button>
        </DialogActions>
      </Dialog> */}

      {/* Image Preview Dialog */}
      <Dialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        maxWidth="md"
      >
        <DialogTitle>Image Preview</DialogTitle>
        <DialogContent>
          <Box
            component="img"
            src={seeImage}
            alt="Preview"
            sx={{ width: "100%" }}
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              setPreviewOpen(false);
              setSeeImage("");
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Resolved Data Dialog */}
      <Dialog
        open={ticketReslovdopen}
        onClose={() => handleOpenView(false)}
        maxWidth="md"
      >
        <DialogTitle>Issue Resolved</DialogTitle>
        <DialogContent>
          <TableContainer
            component={Paper}
            sx={{ mt: 2, border: 1, borderColor: "divider" }}
          >
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "primary.main" }}>
                  {["S.No", "Message", "Image"].map((h) => (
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
                {reslovedData.map((row, i) => (
                  <TableRow key={row.id}>
                    <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                      {i + 1}
                    </TableCell>
                    {/* <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                      {row.ticketId}
                    </TableCell>
                    <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                      {row.userId}
                    </TableCell> */}
                    <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                      {row.message}
                    </TableCell>
                    <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                      {row.mediaIds?.length ? (
                        <Button
                          size="small"
                          onClick={(e) =>
                            handlePreview(
                              e,
                              row.mediaIds[row.mediaIds.length - 1]
                            )
                          }
                        >
                          View
                        </Button>
                      ) : (
                        "NA"
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setTicketReslovdopen(false)}
            variant="contained"
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
