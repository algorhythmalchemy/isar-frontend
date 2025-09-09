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
  GetReplayDataUser,
  getReslovedData,
  getTicketCategory,
  getUserTickets,
  PreviewFile,
  UploadImges,
} from "@/lib/axiosApiServices";
import { useAuth } from "@/context/AuthContext";
import { useTranslation } from "react-i18next";
import ReplyDialog from "./ReplyDialog";
import { useRouter } from "next/router";

export default function TicketRaisingPage() {
  const { userInfo } = useAuth();
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [ticketReslovdopen, setTicketReslovdopen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [openDiscrption, setOpenDiscrption] = useState(false);
  const [categories, setCategories] = useState([]);
  const priorityList = ["LOW", "MEDIUM", "HIGH", "URGENT"];
  const [historyData, setHistoryData] = useState([]);
  const [reslovedData, setReslovedData] = useState([]);
  const fileInputRef = useRef(null);
  const [seeImage, setSeeImage] = useState("");
  const [seeDiscrption, setSeeDiscrption] = useState("");

  const [replayMeassage, setReplayMeassage] = useState(false);
  const [replayData, setReplayData] = useState([]);
  const router = useRouter();

  const priorityColors = {
    low: "#198754 ",
    medium: " #ffc107",
    high: "#0d6efd ",
    urgent: "#dc3545 ",
  };
  const statusColors = {
    open: "#198754 ",
    closed: "#ffc107",
  };
  const handleToCloseReplay = () => {
    setReplayMeassage(false);
  };

  // Toggle description dialog
  const handleToDiscrptionOpen = (data) => {
    setOpenDiscrption(data);
    setSeeImage("");
  };

  // Fetch user ticket history
  const getUserTicketsHistory = async () => {
    try {
      const res = await getUserTickets(userInfo?.family_name);
      setHistoryData(res?.data);
    } catch (error) {
      console.error(error);
    }
  };

  // Fetch ticket categories
  const getTicketCategoryData = async () => {
    try {
      const res = await getTicketCategory("all");
      setCategories(res?.data);
    } catch (error) {
      console.error(error);
    }
  };

  // Fetch resolved messages for a ticket
  const fetchReslovedDataUser = async (ticketId) => {
    try {
      const res = await getReslovedData(ticketId);
      setReslovedData(res);
      setTicketReslovdopen(true);
    } catch (error) {
      console.error(error);
    }
  };

  //Fetch Replay Data
  const ShowReplayData = async (ticketId) => {
    try {
      const res = await GetReplayDataUser(ticketId);
      setReplayMeassage(true);
      setReplayData(res?.data);
    } catch (error) {
      console.error(error);
    }
  };

  // Upload image handler
  const handleFileChange = async (event) => {
    const file = event.currentTarget.files[0];
    const formData = new FormData();
    formData.append("file", file);
    formData.append("mediaPurpose", "ticket raise");
    try {
      const res = await UploadImges(formData);
      formik.setFieldValue("image", res?.data?.mediaId);
    } catch (error) {
      console.error(error);
    }
  };

  // Preview image handler
  const handlePreview = async (e, mediaId) => {
    e.preventDefault();
    try {
      const result = await PreviewFile(String(mediaId));
      if (result instanceof Blob) {
        const blobUrl = URL.createObjectURL(result);
        setSeeImage(blobUrl);
      } else {
        alert("File not available for preview.");
      }
    } catch (err) {
    } finally {
      setPreviewOpen(true);
    }
  };

  // Initialize data
  useEffect(() => {
    getTicketCategoryData();
    getUserTicketsHistory();
  }, []);

  // Create new ticket
  const NewCreateTicket = async (payload) => {
    try {
      await CreateTicket(payload);
      getUserTicketsHistory();
      formik.resetForm();
      if (fileInputRef.current) fileInputRef.current.value = null;
      setOpen(false);
    } catch (error) {
      console.error(error);
    }
  };

  // Cleanup blob URL
  useEffect(() => {
    return () => {
      if (seeImage) {
        URL.revokeObjectURL(seeImage);
      }
    };
  }, [seeImage]);

  // Formik setup
  const formik = useFormik({
    initialValues: {
      category: "",
      title: "",
      description: "",
      image: "",
      priority: "",
    },
    validationSchema: Yup.object({
      category: Yup.string().required(t("Category is required")),
      title: Yup.string().required(t("Title is required")),
      description: Yup.string().required(t("Description is required")),
      priority: Yup.string().required(t("Priority is required")),
    }),
    onSubmit: (values) => {
      const payload = {
        title: values.title,
        subject: "",
        description: values.description,
        categoryId: values.category,
        priority: values.priority,
        createdByUserId: userInfo?.family_name,
        mediaIds: values.image ? [values.image] : [],
      };
      NewCreateTicket(payload);
    },
  });

  // Dialog controls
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
  const handleOpenView = (flag) => setTicketReslovdopen(flag);

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        {t("Issue Management System")}
      </Typography>
      {/* Raise Ticket Button */}
      <Box textAlign="right" p={3}>
        <Button variant="contained" onClick={handleOpen}>
          {t("Raise Issue")}
        </Button>
      </Box>

      {/* Ticket History Table */}
      <TableContainer
        component={Paper}
        sx={{ mb: 4, border: 1, borderColor: "divider" }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "primary.main" }}>
              {[
                t("Number"),
                // "Ticket Id",
                t("Category Name"),
                t("Title"),
                // t("Description"),
                t("Image"),
                t("Priority"),
                t("Status"),
                t("Action"),
              ].map((hdr) => (
                <TableCell
                  key={hdr}
                  sx={{
                    color: "white",
                    borderRight: 1,
                    borderColor: "divider",
                  }}
                >
                  {hdr}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {historyData.length > 0 ? (
              historyData.map((row, idx) => (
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
                  {/* <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                    <Box>{row.description}</Box>
                  </TableCell> */}
                  <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                    {row.mediaIds?.length > 0 ? (
                      <Button
                        size="small"
                        onClick={(e) =>
                          handlePreview(
                            e,
                            row.mediaIds[row.mediaIds.length - 1]
                          )
                        }
                      >
                        {t("View Image")}
                      </Button>
                    ) : (
                      "NA"
                    )}
                  </TableCell>
                  <TableCell
                    sx={{
                      borderRight: 1,
                      borderColor: "divider",
                      color: priorityColors[row.priority.toLowerCase()],
                    }}
                  >
                    {row.priority}
                  </TableCell>
                  <TableCell
                    sx={{
                      borderRight: 1,
                      borderColor: "divider",
                      color: statusColors[row.status.toLowerCase()],
                    }}
                  >
                    {row.status}
                  </TableCell>
                  <TableCell>
                    <Button
                      size="small"
                      variant="contained"
                      onClick={() => {
                        router.push({
                          pathname: "/ticket/viewticket",
                          query: {
                            ticketId: row.ticketId,
                          },
                        });
                      }}
                    >
                      {t("View Responses")}
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  {t("No Data Found")}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* New Ticket Dialog */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>{t("Issue Creation")}</DialogTitle>
        <DialogContent>
          <Box mt={2} component="form" onSubmit={formik.handleSubmit}>
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel id="category-label">{t("Category")} *</InputLabel>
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
                {categories.map((cat) => (
                  <MenuItem key={cat.categoryId} value={cat.categoryId}>
                    {cat.name}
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
              <InputLabel id="priority-label">{t("Priority")} *</InputLabel>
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
                {priorityList.map((p) => (
                  <MenuItem key={p} value={p}>
                    {p}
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
              label={t("Title")}
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.title && Boolean(formik.errors.title)}
              helperText={formik.touched.title && formik.errors.title}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              id="description"
              name="description"
              label={t("Description")}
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
                {t("Upload Image")} ({t("Optional")})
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
                  onClick={(e) => handlePreview(e, formik.values.image)}
                >
                  {t("Preview Image")}
                </Button>
              )}
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>{t("Cancel")}</Button>
          <Button onClick={formik.handleSubmit} variant="contained">
            {t("Send")}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Image Preview Dialog */}
      <Dialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        fullScreen
      >
        <DialogTitle>{t("Image Preview")}</DialogTitle>

        <DialogContent
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            p: 0,
          }}
        >
          {seeImage ? (
            <Box
              component="img"
              src={seeImage}
              alt="Preview"
              sx={{
                maxWidth: "100%",
                maxHeight: "100vh",
                objectFit: "contain",
              }}
            />
          ) : (
            <Typography>{t("No image to preview")}</Typography>
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setPreviewOpen(false)} variant="contained">
            {t("Close")}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Resolved Data Dialog */}
      <Dialog
        open={ticketReslovdopen}
        onClose={() => handleOpenView(false)}
        maxWidth="md"
      >
        <DialogTitle>{t("Issue Resolved")}</DialogTitle>
        <DialogContent>
          <TableContainer
            component={Paper}
            sx={{ mb: 4, border: 1, borderColor: "divider" }}
          >
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "primary.main" }}>
                  {["S.No", "Message", "Image"].map((hdr) => (
                    <TableCell
                      key={hdr}
                      sx={{
                        color: "white",
                        borderRight: 1,
                        borderColor: "divider",
                      }}
                    >
                      {hdr}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {reslovedData.map((row, idx) => (
                  <TableRow key={row.id}>
                    <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                      {idx + 1}
                    </TableCell>
                    <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                      {row.message}
                    </TableCell>
                    <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                      {row.mediaIds?.length > 0 ? (
                        <Button
                          size="small"
                          onClick={(e) =>
                            handlePreview(
                              e,
                              row.mediaIds[row.mediaIds.length - 1]
                            )
                          }
                        >
                          {t("View")}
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
          <Button onClick={() => handleOpenView(false)} variant="contained">
            {t("Close")}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Description Dialog */}
      <Dialog
        open={openDiscrption}
        onClose={() => handleToDiscrptionOpen(false)}
        maxWidth="md"
      >
        <DialogTitle>{t("View more")}</DialogTitle>
        <DialogContent>
          <Typography variant="h6" gutterBottom>
            {t("Description")}
          </Typography>
          <Typography>{seeDiscrption}</Typography>

          <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
            {t("Uploaded Image")}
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
            {t("Close")}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Replay Message Dialog */}

      <ReplyDialog
        open={replayMeassage}
        handleToCloseReplay={handleToCloseReplay}
        data={replayData}
      />
    </Box>
  );
}
