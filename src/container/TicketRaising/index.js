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
  PreviewFile,
  UploadImges,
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
  const [imageUrl, setImageUrl] = useState("");
  const [seeImage, setSeeImage] = useState("");
  const [seeDiscrption, setSeeDiscrption] = useState("");
  const [openDiscrption, setOpenDiscrption] = useState(false);

  const handleToDiscrptionOpen = (data) => {
    setOpenDiscrption(data);
  };

  const getUserTicketsHistory = async () => {
    try {
      const res = await getUserTickets(userInfo?.userId);
      setHistoryData(res?.data);
    } catch (error) {
      console.error(error);
    }
  };

  const getTicketCategoryData = async () => {
    try {
      const res = await getTicketCategory("all");

      setCategories(res?.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchReslovedDataUser = async (ticketId) => {
    try {
      const res = await getReslovedData(ticketId);
      setReslovedData(res);
    } catch (error) {
      console.error(error);
    }
  };

  const handleFileChange = async (event) => {
    const file = event.currentTarget.files[0];
    const formData = new FormData();
    formData.append("file", file);
    formData.append("mediaPurpose", `ticket raise`);
    try {
      const res = await UploadImges(formData);
      formik.setFieldValue("image", res?.data?.mediaId);
    } catch (error) {
      console.error(error);
    }
  };

  const handlePreview = async (e, imageUrl) => {
    e.preventDefault();

    try {
      const result = await PreviewFile(String(imageUrl));

      if (result instanceof Blob) {
        const blobUrl = URL.createObjectURL(result);
        return blobUrl;
      } else {
        alert("File not available for preview.");
      }
    } catch (err) {
      alert("Failed to preview file.");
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
      // subject: "",
      description: "",
      image: "",
      priority: "",
    },
    validationSchema: Yup.object({
      category: Yup.string().required("Category is required"),
      title: Yup.string().required("Title is required"),
      description: Yup.string().required("Description is required"),
      // subject: Yup.string().required("Subject is required"),
      priority: Yup.string().required("Priority is required"),
    }),
    onSubmit: (values) => {
      // handle ticket submission

      const payload = {
        title: values?.title,
        subject: "",
        description: values?.description,
        categoryId: values?.category, // clarification module
        priority: values?.priority,
        createdByUserId: userInfo?.userId, // ticketuser4
        mediaIds: [values?.image],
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
                Description/Image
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
                    <Box>
                      {row.description?.slice(0, 5)}....
                      <Button
                        onClick={async (e) => {
                          e.preventDefault();
                          console.log(row?.mediaIds[0], "row?.mediaIds");

                          if (row?.mediaIds.length > 0) {
                            const blobUrl = await handlePreview(
                              e,
                              row?.mediaIds[0]
                            );
                            if (blobUrl) {
                              setSeeImage(blobUrl);
                              setSeeDiscrption(row?.description);
                              setOpenDiscrption(true);
                            }
                          } else {
                            setSeeDiscrption(row?.description);
                            setOpenDiscrption(true);
                          }
                        }}
                      >
                        View More
                      </Button>
                    </Box>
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

            {/* <TextField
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
            /> */}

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
                <Button
                  sx={{ ml: 2 }}
                  variant="text"
                  onClick={async (e) => {
                    e.preventDefault();
                    const blobUrl = await handlePreview(e, formik.values.image);
                    if (blobUrl) {
                      setSeeImage(blobUrl);
                      setPreviewOpen(true);
                    }
                  }}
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
            <Box component="img" src={imageUrl} alt="Preview" />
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

      {/* description data */}
      <Dialog
        open={openDiscrption}
        onClose={() => handleToDiscrptionOpen(false)}
        maxWidth="md"
      >
        <DialogTitle>View More</DialogTitle>
        <DialogContent>
          <Typography variant="h6" gutterBottom>
            Description
          </Typography>
          <Typography>{seeDiscrption}</Typography>

          <Typography variant="h6" gutterBottom sx={{ marginTop: 2 }}>
            Uploaded Image
          </Typography>
          <Box>
            <img
              src={seeImage}
              alt="Preview"
              height={100}
              width={100}
              style={{ marginTop: "10px" }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => handleToDiscrptionOpen(false)}
            variant="contained"
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
