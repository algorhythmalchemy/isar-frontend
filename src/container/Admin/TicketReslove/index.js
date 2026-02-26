import React, { useEffect, useRef, useState } from "react";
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
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  OutlinedInput,
  Checkbox,
  ListItemText,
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
  getTicketCategory,
} from "@/lib/axiosApiServices";
import AdminReplyDialog from "./AdminReplyDialog";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
const priorityOptions = ["low", "medium", "high", "urgent"];
export default function TicketPage() {
  const { userInfo } = useAuth();
  const { t } = useTranslation();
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
  const [expandedRows, setExpandedRows] = React.useState({});
  const [searchText, setSearchText] = React.useState("");
  const [selectedPriorities, setSelectedPriorities] = React.useState([]);
  const [selectedCategories, setSelectedCategories] = React.useState([]);
  const [categoryOptions, setCategoryOptions] = React.useState([]);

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

  // Filter tickets based on selected filters
  const filteredTickets = ticketData.filter((ticket) => {
    const matchesSearch = ticket.ticketId
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesPriority =
      selectedPriorities.length === 0 ||
      selectedPriorities.includes(ticket.priority.toLowerCase());

    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(ticket.categoryId); // Use ticket.categoryId instead of categoryName

    return matchesSearch && matchesPriority && matchesCategory;
  });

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
      const res = await getAdminTicketes(userInfo?.family_name);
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

  const handleClose = () => {
    setOpen(false);
    formik.resetForm();
  };

  const toggleShow = (ticketId, field) => {
    const key = `${ticketId}-${field}`;
    setExpandedRows((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Handle multi-select changes
  const handlePriorityChange = (event) => {
    const {
      target: { value },
    } = event;
    setSelectedPriorities(typeof value === "string" ? value.split(",") : value);
  };

  const handleCategoryChange = (event) => {
    const {
      target: { value },
    } = event;
    const selected = typeof value === "string" ? value.split(",") : value;
    setSelectedCategories(selected);
  };

  const handleSearchChange = (event) => {
    setSearchText(event.target.value);
  };

  useEffect(() => {
    if (userInfo?.family_name) fetchTickets();
  }, [userInfo?.family_name]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await getTicketCategory("all"); // not undefined
        setCategoryOptions(res.data); // depends on your API structure
      } catch (error) {
        console.error("Failed to fetch categories", error);
      }
    };

    fetchCategories();
  }, []);

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        {t("Issue Management System")}
      </Typography>
      {/* Filters */}
      <Box
        sx={{
          display: "flex",
          gap: 2,
          mb: 3,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <TextField
          label={t("Search")}
          variant="outlined"
          value={searchText}
          onChange={handleSearchChange}
          sx={{ minWidth: 200 }}
          placeholder={t("Search by Ticket Id...")}
        />{" "}
        <FormControl sx={{ minWidth: 200 }}>
          {" "}
          <InputLabel id="priority-multi-select-label">
            {t("Priority")}
          </InputLabel>{" "}
          <Select
            labelId="priority-multi-select-label"
            multiple
            value={selectedPriorities}
            onChange={handlePriorityChange}
            input={<OutlinedInput label="Priority" />}
            renderValue={(selected) => selected.join(", ")}
          >
            {" "}
            {priorityOptions.map((priority) => (
              <MenuItem key={priority} value={priority}>
                {" "}
                <Checkbox
                  checked={selectedPriorities.indexOf(priority) > -1}
                />{" "}
                <ListItemText
                  primary={priority.charAt(0).toUpperCase() + priority.slice(1)}
                />{" "}
              </MenuItem>
            ))}{" "}
          </Select>{" "}
        </FormControl>{" "}
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel id="category-multi-select-label">
            {t("Category")}
          </InputLabel>
          <Select
            labelId="category-multi-select-label"
            multiple
            value={selectedCategories}
            onChange={handleCategoryChange}
            input={<OutlinedInput label="Category" />}
            renderValue={(selected) =>
              categoryOptions
                .filter((cat) => selected.includes(cat.categoryId))
                .map((cat) => cat.name)
                .join(", ")
            }
          >
            {categoryOptions.map((category) => (
              <MenuItem key={category.categoryId} value={category.categoryId}>
                <Checkbox
                  checked={selectedCategories.includes(category.categoryId)}
                />
                <ListItemText primary={category.name} />
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <TableContainer
        component={Paper}
        sx={{ border: 1, borderColor: "divider" }}
      >
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: "primary.main" }}>
              {[
                t("S.No"),
                t("Ticket Id"),
                t("Category"),
                t("Title"),
                // "Subject",
                // "Description",
                // "Image",
                t("Priority"),
                t("Status"),
                t("Action"),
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
            {filteredTickets.length > 0 ? (
              filteredTickets.map((row, idx) => (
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
                  {/* <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                    {row.title}
                  </TableCell> */}
                  <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                    {(() => {
                      const isLong = row.title.length > 10;
                      const key = `${row.ticketId}-title`;
                      const showFull = expandedRows[key] || false;
                      const displayedText =
                        showFull || !isLong
                          ? row.title
                          : `${row.title.slice(0, 50)}...`;

                      return (
                        <>
                          {displayedText}
                          {isLong && (
                            <Button
                              onClick={() => toggleShow(row.ticketId, "title")}
                              variant="text"
                              size="small"
                            >
                              {showFull ? "Show Less" : "Show More"}
                            </Button>
                          )}
                        </>
                      );
                    })()}
                  </TableCell>
                  {/* <TableCell sx={{ borderRight: 1, borderColor: "divider" }}>
                    {(() => {
                      const isLong = row.description?.length > 30;
                      const key = `${row.ticketId}-description`;
                      const showFull = expandedRows[key] || false;
                      const displayedText =
                        showFull || !isLong
                          ? row.description
                          : `${row.description.slice(0, 10)}...`;

                      return (
                        <>
                          {displayedText}
                          {isLong && (
                            <Button
                              onClick={() =>
                                toggleShow(row.ticketId, "description")
                              }
                              variant="text"
                              size="small"
                              sx={{ marginLeft: 1, textTransform: "none" }}
                            >
                              {showFull ? "Show Less" : "Show More"}
                            </Button>
                          )}
                        </>
                      );
                    })()}
                  </TableCell> */}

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
                      View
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
            component="form"ticket/ticketresloved/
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
                              row.mediaIds[row.mediaIds.length - 1],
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
