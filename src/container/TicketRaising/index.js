import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Typography,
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
  Select,
  MenuItem,
  InputLabel,
  FormControl,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  CreateTicket,
  getReslovedData,
  getTicketCategory,
  getUserTickets,
} from "@/lib/axiosApiServices";
import { useAuth } from "@/context/AuthContext";

// Sample history data

export default function TicketRaisingPage() {
  const { userInfo } = useAuth();
  const [open, setOpen] = useState(false);
  const [ticketReslovdopen, setTicketReslovdopen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const priorityList = ["LOW", "MEDIUM", "HIGH", "URGENT"];
  const [historyData, setHistoryData] = useState([]);
  const [reslovedData, setReslovedData] = useState();
  const fileInputRef = useRef(null);

  const getUserTicketsHistory = async () => {
    try {
      const res = await getUserTickets(userInfo?.userId);
      console.log(res);
      setHistoryData(res?.data);
    } catch (error) {
      console.error(error);
    }
  };

  const getTicketCategoryData = async () => {
    try {
      const res = await getTicketCategory("all");
      console.log(res);
      setCategories(res?.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchReslovedDataUser = async (ticketId) => {
    try {
      const res = await getReslovedData(ticketId);
      console.log(res);
      setReslovedData(res);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getTicketCategoryData();
    getUserTicketsHistory();
  }, []);

  const NewCreateTicket = async (payload) => {
    try {
      const data = await CreateTicket(payload);
      getUserTicketsHistory();
      formik.resetForm();
      if (fileInputRef.current) fileInputRef.current.value = null;
      setOpen(false);
    } catch (error) {
      console.error(error);
    }
  };

  // ref for file input to reset

  const formik = useFormik({
    initialValues: {
      category: "",
      title: "",
      subject: "",
      description: "",
      image: null,
      priority: "",
    },
    validationSchema: Yup.object({
      category: Yup.string().required("Category is required"),
      title: Yup.string().required("Title is required"),
      description: Yup.string().required("Description is required"),
      subject: Yup.string().required("Subject is required"),
      priority: Yup.string().required("Priority is required"),
    }),
    onSubmit: (values) => {
      // handle ticket submission

      const payload = {
        title: values?.title,
        subject: values?.subject,
        description: values?.description,
        categoryId: values?.category, // clarification module
        priority: values?.priority,
        createdByUserId: userInfo?.userId, // ticketuser4
      };

      NewCreateTicket(payload);
    },
  });

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    formik.resetForm();
    if (fileInputRef.current) fileInputRef.current.value = null;
    setOpen(false);
    setPreviewOpen(false);
  };

  const handleFileChange = (event) => {
    const file = event.currentTarget.files[0];
    formik.setFieldValue("image", file);
  };

  const handlePreview = () => {
    setPreviewOpen(true);
  };

  const handleCancelImage = () => {
    formik.setFieldValue("image", null);
    if (fileInputRef.current) fileInputRef.current.value = null;
    setPreviewOpen(false);
  };

  const handleOpenView = (data) => {
    setTicketReslovdopen(data);
  };

  useEffect(() => {
    // cleanup on unmount
    return () => {
      if (formik.values.image) {
        URL.revokeObjectURL(formik.values.image);
      }
    };
  }, [formik.values.image]);

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Ticket Raising
      </Typography>

      <TableContainer
        component={Paper}
        sx={{ mb: 4, border: 1, borderColor: "divider" }}
      >
        <Table>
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

          {historyData.length > 0 ? (
            <TableBody>
              {historyData.map((row, idx) => (
                <TableRow key={row.id}>
                  <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                    {idx + 1}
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
                      "Pending"
                    ) : row.status == "CLOSED" ? (
                      <Box
                        sx={{
                          display: "flex",
                        }}
                      >
                        <Button
                          variant="contained"
                          onClick={() => {
                            handleOpenView(true);
                            fetchReslovedDataUser(row.ticketId);
                          }}
                        >
                          View
                        </Button>
                        <Button
                          variant="contained"
                          onClick={handleOpen}
                          sx={{
                            marginLeft: "5px",
                          }}
                        >
                          Raise Ticket
                        </Button>
                      </Box>
                    ) : null}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          ) : (
            <TableBody>
              <TableCell
                colSpan={7} // set to number of columns in your table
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

      <Box textAlign="center">
        <Button variant="contained" onClick={handleOpen}>
          Raise Ticket
        </Button>
      </Box>

      {/* Ticket Form Dialog */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>Raise New Ticket</DialogTitle>
        <DialogContent>
          <Box mt={2} component="form" onSubmit={formik.handleSubmit}>
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel id="category-label">Category *</InputLabel>
              <Select
                labelId="category-label"
                id="category"
                name="category"
                value={formik.values.category}
                label="Category *"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.category && Boolean(formik.errors.category)
                }
              >
                {categories?.map((cat) => (
                  <MenuItem key={cat?.categoryId} value={cat?.categoryId}>
                    {cat?.name}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.category && formik.errors.category && (
                <Typography color="error" variant="body2">
                  {formik.errors.category}
                </Typography>
              )}
            </FormControl>

            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel id="priority-label">Priority *</InputLabel>
              <Select
                labelId="priority-label"
                id="priority"
                name="priority"
                value={formik.values.priority}
                label="Priority *"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.priority && Boolean(formik.errors.priority)
                }
              >
                {priorityList?.map((priority) => (
                  <MenuItem key={priority} value={priority}>
                    {priority}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.priority && formik.errors.priority && (
                <Typography color="error" variant="body2">
                  {formik.errors.priority}
                </Typography>
              )}
            </FormControl>

            <TextField
              fullWidth
              id="title"
              name="title"
              label="Title *"
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.title && Boolean(formik.errors.title)}
              helperText={formik.touched.title && formik.errors.title}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              id="subject"
              name="subject"
              label="Subject *"
              multiline
              rows={4}
              value={formik.values.subject}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.subject && Boolean(formik.errors.subject)}
              helperText={formik.touched.subject && formik.errors.subject}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              id="description"
              name="description"
              label="Description *"
              multiline
              rows={4}
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.description && Boolean(formik.errors.description)
              }
              helperText={
                formik.touched.description && formik.errors.description
              }
              sx={{ mb: 2 }}
            />

            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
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
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={formik.handleSubmit} variant="contained">
            Send
          </Button>
        </DialogActions>
      </Dialog>

      {/* Preview Dialog */}
      <Dialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        maxWidth="xs"
      >
        <DialogTitle>Image Preview</DialogTitle>
        <DialogContent>
          {formik.values.image && (
            <Box
              component="img"
              src={URL.createObjectURL(formik.values.image)}
              alt="Preview"
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancelImage}>Cancel Image</Button>
          <Button onClick={() => setPreviewOpen(false)} variant="contained">
            Close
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
                    Message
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
