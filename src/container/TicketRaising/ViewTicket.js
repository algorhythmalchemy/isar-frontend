import React from "react";
import { useRouter } from "next/router";
import { useEffect, useState, useRef } from "react";
import {
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import {
  GetReplayDataAdmin,
  ClosingIssue,
  PreviewFile,
  ReplayMeassageTicket,
  UploadImges,
  escalateTicket,
} from "@/lib/axiosApiServices";
import { FaCircle, FaStar } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { useFormik } from "formik";
import * as Yup from "yup";
import Image from "next/image";
import DialogContentText from "@mui/material/DialogContentText";
import ClarificationDialog from "@/components/Clarification/ClarificationDialog";
import NaaCLoader from "@/components/NaaCLoader";
import { useAuth } from "@/context/AuthContext";
const timeAgo = (dateString) => {
  const now = new Date();
  const commentDate = new Date(dateString);
  const diffMs = now - commentDate;

  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays > 0) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;

  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  if (diffHours > 0) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;

  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  if (diffMinutes > 0)
    return `${diffMinutes} minute${diffMinutes > 1 ? "s" : ""} ago`;

  return "Just now";
};

const ViewTicket = () => {
  const router = useRouter();
  const { ticketId } = router.query;
  const { t } = useTranslation();
  const fileInputRef = useRef(null);
  const [replayData, setReplayData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [seeImage, setSeeImage] = useState("");
  const [open, setOpen] = useState(false);
  const [commentImageId, setCommentImageId] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [markSolvedOpen, setMarkSolvedOpen] = useState(false);
  const [markSolvedText, setMarkSolvedText] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const { userInfo } = useAuth();

  console.log(userInfo, "userInfo");

  useEffect(() => {
    if (!ticketId) return;

    const fetchReplayData = async () => {
      setLoading(true);
      try {
        const res = await GetReplayDataAdmin(ticketId);
        setReplayData(res?.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchReplayData();
  }, [ticketId]);

  useEffect(() => {
    if (dialogOpen && ticketId) {
      (async () => {
        try {
          const userResponse = await escalateTicket(ticketId);
          setSelectedUser(userResponse.data || null);
        } catch (error) {
          console.error("Failed to fetch categories for user:", error);
        }
      })();
    }
  }, [ticketId]);

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
  };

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
      category: Yup.string().required("Category is required"),
      title: Yup.string().required("Title is required"),
      description: Yup.string().required("Description is required"),
      priority: Yup.string().required("Priority is required"),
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

  // ✅ Move this inside the component
  const handleAddComment = async () => {
    if (!newComment.trim() && !commentImageId) {
      return;
    }

    const userId = "06351368-acd5-467d-b5a8-68f136acf2ce"; // your actual user id

    try {
      const payload = {
        ticketId,
        message: newComment,
        userId,
        mediaIds: commentImageId ? [commentImageId] : [],
      };

      const res = await ReplayMeassageTicket(payload);

      // Clear fields
      setNewComment("");
      setCommentImageId(null);
      setErrorMessage("");

      // Refresh replies
      const updated = await GetReplayDataAdmin(ticketId);
      setReplayData(updated?.data);
    } catch (error) {
      console.error("Failed to send comment", error);

      // Extract message from error response
      const apiMessage =
        error?.response?.data?.data?.message ||
        "Something went wrong. Please try again.";

      setErrorMessage(apiMessage);
    }
  };

  // ✅ Move this inside the component
  const handleMarkAsSolved = async () => {
    setMarkSolvedOpen(true);
  };
  const handleConfirmMarkSolved = async () => {
    setMarkSolvedOpen(false);
    try {
      await ClosingIssue(ticketId, "CLOSED");
      const res = await GetReplayDataAdmin(ticketId);
      setReplayData(res?.data);
    } catch (error) {
      console.error("Failed to mark as solved", error);
    }
  };

  // Preview image handler
  const handlePreview = async (e, mediaId) => {
    setLoading(true);
    e.preventDefault();
    try {
      const result = await PreviewFile(String(mediaId));
      if (result instanceof Blob) {
        const blobUrl = URL.createObjectURL(result);
        setSeeImage(blobUrl);
      } else {
        // alert("File not available for preview.");
      }
    } catch (err) {
    } finally {
      setPreviewOpen(true);
      setLoading(false);
    }
  };

  const handleCancelImage = () => {
    formik.setFieldValue("image", null);
    if (fileInputRef.current) fileInputRef.current.value = null;
    setPreviewOpen(false);
  };
  const handleClickOpen = async () => {
    if (!replayData.mediaIds || replayData.mediaIds.length === 0) {
      // alert("No image available.");
      return;
    }

    try {
      const result = await PreviewFile(String(replayData.mediaIds[0])); // Assuming mediaIds is an array
      if (result instanceof Blob) {
        const blobUrl = URL.createObjectURL(result);
        setSeeImage(blobUrl);
        setOpen(true);
      } else {
        // alert("Image preview not available.");
      }
    } catch (error) {
      console.error(error);
      // alert("Failed to load image.");
    }
  };

  const handleClose = () => {
    setOpen(false);
    setSeeImage(null);
  };

  const statusClarificationUpdate = async () => {
    setDialogOpen(false);
    try {
      const data = statusClarification(
        clarificationId,
        institutionId,
        "clarification_submitted"
      );
      notify({
        message: data?.message || `Clarification Updated`,
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
      router.reload();
    } catch (err) {
      notify({
        message: `${
          err?.response?.data?.message ||
          err?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "center",
        },
      });
    }
  };

  const handleEscalateTicket = async () => {
    setDialogOpen(false);
    try {
      const payload = {
        priority: replayData.priority,
        assignedToUserId: replayData.assignedToUserId,
        status: replayData.status,
        mediaIds: replayData.mediaIds || [],
        escalationLevel: replayData.escalationLevel || "LEVEL_1",
        dueAt: replayData.dueAt || new Date().toISOString(),
        closedAt: replayData.closedAt || null,
      };

      await escalateTicket(ticketId, payload);

      // Optional: Notify user and refresh data
      alert("Ticket escalated successfully.");
      const res = await GetReplayDataAdmin(ticketId);
      setReplayData(res?.data);
    } catch (error) {
      console.error("Failed to escalate ticket", error);
      alert("Failed to escalate ticket.");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!replayData) return <p>No data found</p>;

  return (
    <div
      style={{
        display: "flex",
        gap: 30,
        maxWidth: 1000,
        margin: "40px auto",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Left side: Comments */}
      <div style={{ flex: 2 }}>
        <h2>{replayData.title}</h2>
        <p>{replayData.description}</p>
        <hr />

        {replayData.comments && replayData.comments.length > 0 ? (
          replayData.comments.map((comment) => (
            <div key={comment.commentId} style={{ marginBottom: 30 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    backgroundColor: "#ebeaea",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    marginRight: 10,
                    color: "#0078d4",
                    fontWeight: "bold",
                    fontSize: 18,
                    position: "relative",
                  }}
                >
                  {comment.userName.charAt(0).toUpperCase()}
                  {comment.commentType === "STAFF_REPLY" ? (
                    <FaStar
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: "80%",
                        transform: "translateX(-50%)",
                        color: "#ffc107",
                        fontSize: "medium",
                      }}
                    />
                  ) : (
                    <FaCircle
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: "80%",
                        transform: "translateX(-50%)",
                        color: "#0d6efd ",
                        fontSize: "small",
                      }}
                    />
                  )}
                  {comment.userName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: "bold", fontSize: 14 }}>
                    {comment.userName}
                  </div>
                  <div style={{ fontSize: 12, color: "#666" }}>
                    {timeAgo(comment.createdAt)}
                  </div>
                </div>
              </div>
              <div
                style={{
                  whiteSpace: "pre-wrap",
                  fontSize: 14,
                  lineHeight: 1.5,
                }}
              >
                {comment.message}
              </div>
              <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                {comment.mediaIds.map((id) => (
                  <div key={id} style={{ marginBottom: 16 }}>
                    <Button size="small" onClick={(e) => handlePreview(e, id)}>
                      {t("View Image")}
                    </Button>
                  </div>
                ))}
              </div>
              <hr style={{ marginTop: 20, borderColor: "#ddd" }} />
            </div>
          ))
        ) : (
          <p>{t("No comments available")}</p>
        )}
        <div style={{ marginTop: 40 }}>
          <textarea
            placeholder={t("Add to conversation")}
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            rows={4}
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 4,
              border: "1px solid #ccc",
              fontSize: 14,
              resize: "vertical",
              backgroundColor:
                replayData.status === "CLOSED" ? "#f0f0f0" : "white",
              cursor: replayData.status === "CLOSED" ? "not-allowed" : "auto",
            }}
            disabled={replayData.status === "CLOSED"}
          />

          <Button variant="outlined" component="label">
            {t("Upload Image")} ({t("Optional")})
            <input
              ref={fileInputRef}
              type="file"
              hidden
              accept="image/*"
              onChange={async (e) => {
                const file = e.currentTarget.files[0];
                if (!file) return;

                const formData = new FormData();
                formData.append("file", file);
                formData.append("mediaPurpose", "comment");

                try {
                  const res = await UploadImges(formData);
                  setCommentImageId(res.data.mediaId);
                } catch (error) {
                  console.error(error);
                }
              }}
              disabled={replayData.status === "CLOSED"}
            />
          </Button>
          {loading && <NaaCLoader />}
          {commentImageId && (
            <Button
              sx={{ ml: 2 }}
              variant="text"
              onClick={(e) => handlePreview(e, commentImageId)}
            >
              {t("Preview Image")}
            </Button>
          )}

          {/* Image Preview Dialog */}
          <Dialog
            open={previewOpen}
            onClose={() => setPreviewOpen(false)}
            fullScreen
            // maxWidth="xs"
          >
            <DialogTitle>{t("Image Preview")}</DialogTitle>
            <DialogContent>
              {seeImage ? (
                <Box
                  component="img"
                  src={seeImage}
                  alt="Preview"
                  sx={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              ) : (
                <Typography>{t("No image to preview")}</Typography>
              )}
            </DialogContent>
            <DialogActions>
              {/* <Button onClick={handleCancelImage}>{t("Cancel Image")}</Button> */}
              <Button onClick={() => setPreviewOpen(false)} variant="contained">
                {t("Close")}
              </Button>
            </DialogActions>
          </Dialog>

          <div>
            <button
              onClick={handleAddComment}
              disabled={replayData.status === "CLOSED"} // Disable button if closed
              style={{
                marginTop: 10,
                padding: "8px 16px",
                backgroundColor:
                  replayData.status === "CLOSED" ? "#aaa" : "#0078d4",
                color: "#fff",
                border: "none",
                borderRadius: 4,
                cursor:
                  replayData.status === "CLOSED" ? "not-allowed" : "pointer",
                fontWeight: "bold",
              }}
            >
              {t("Send")}
            </button>
            {errorMessage && (
              <div style={{ color: "red", marginTop: 8 }}>{errorMessage}</div>
            )}

            <button
              onClick={handleMarkAsSolved}
              disabled={replayData.status === "CLOSED"}
              style={{
                marginTop: 20,
                marginLeft: "20px",
                padding: "8px 16px",
                backgroundColor:
                  replayData.status === "CLOSED" ? "#aaa" : "#4caf50",
                color: "#fff",
                border: "none",
                borderRadius: 4,
                cursor:
                  replayData.status === "CLOSED" ? "not-allowed" : "pointer",
                fontWeight: "bold",
              }}
            >
              {t("Mark as Solved")}
              <Dialog
                open={dialogOpen}
                onClose={() => setDialogOpen(false)}
                aria-labelledby="delete-dialog-title"
              >
                <DialogTitle id="delete-dialog-title">
                  Confirmation Message:
                </DialogTitle>
                <DialogContent>
                  <DialogContentText>
                    This problem is solved, wants
                  </DialogContentText>
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 2 }}>
                  <Button
                    color="error"
                    onClick={() => setDialogOpen(false)}
                    variant="outlined"
                  >
                    {t("Cancel")}
                  </Button>
                  <Button
                    onClick={statusClarificationUpdate}
                    color="success"
                    variant="contained"
                    autoFocus
                  >
                    {t("Submit")}
                  </Button>
                </DialogActions>
              </Dialog>
            </button>
            {(userInfo?.instRole === "admin" ||
              userInfo?.instRole === "irbaadmin") && (
              <button
                onClick={() => setDialogOpen(true)}
                disabled={replayData.status === "CLOSED"}
                style={{
                  marginTop: 20,
                  marginLeft: "20px",
                  padding: "8px 16px",
                  backgroundColor:
                    replayData.status === "CLOSED" ? "#aaa" : "#c4762dff",
                  color: "#fff",
                  border: "none",
                  borderRadius: 4,
                  cursor:
                    replayData.status === "CLOSED" ? "not-allowed" : "pointer",
                  fontWeight: "bold",
                }}
              >
                {t("Escalate")}
              </button>
            )}

            <Dialog
              open={dialogOpen}
              onClose={() => setDialogOpen(false)}
              aria-labelledby="escalate-dialog-title"
            >
              <DialogTitle id="escalate-dialog-title">
                Confirmation Message:
              </DialogTitle>
              <DialogContent>
                <DialogContentText>
                  Are you sure you want to escalate this ticket?
                </DialogContentText>
              </DialogContent>
              <DialogActions sx={{ px: 3, pb: 2 }}>
                <Button
                  color="error"
                  onClick={() => setDialogOpen(false)}
                  variant="outlined"
                >
                  {t("Cancel")}
                </Button>
                <Button
                  onClick={handleEscalateTicket}
                  color="success"
                  variant="contained"
                  autoFocus
                >
                  {t("Submit")}
                </Button>
              </DialogActions>
            </Dialog>
          </div>
        </div>
      </div>
      {/* Right side: Ticket details */}
      <div
        style={{
          flex: 1,
          backgroundColor: "#f9f9f9",
          padding: 20,
          borderRadius: 6,
          boxShadow: "0 0 8px rgba(0,0,0,0.1)",
          fontSize: 14,
          lineHeight: 1.6,
          color: "#333",
        }}
      >
        <h3>{t("Ticket Details")}</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            <tr>
              <td style={{ fontWeight: "bold", padding: "6px 0" }}>
                {t("Requester")}
              </td>
              <td>{replayData.createdByUserName}</td>
            </tr>
            <tr>
              <td style={{ fontWeight: "bold", padding: "6px 0" }}>
                {t("Created")}
              </td>
              <td>{new Date(replayData.createdAt).toLocaleString()}</td>
            </tr>
            <tr>
              <td style={{ fontWeight: "bold", padding: "6px 0" }}>
                {t("Last activity")}
              </td>
              <td>{new Date(replayData.updatedAt).toLocaleString()}</td>
            </tr>
            <tr>
              <td style={{ fontWeight: "bold", padding: "6px 0" }}>
                {t("Assigned to")}
              </td>
              <td>{replayData.assignedToUserName}</td>
            </tr>
            <tr>
              <td style={{ fontWeight: "bold", padding: "6px 0" }}>
                {t("Id")}
              </td>
              {/* <td>#{replayData.ticketId.slice(0, 6)}</td> */}
              <td>{replayData.ticketId}</td>
            </tr>
            <tr>
              <td style={{ fontWeight: "bold", padding: "6px 0" }}>
                {t("Status")}
              </td>
              <td>
                <span
                  style={{
                    backgroundColor:
                      replayData.status === "CLOSED" ? "#e0e0e0" : "#4caf50",
                    color: replayData.status === "CLOSED" ? "#666" : "#fff",
                    padding: "4px 8px",
                    borderRadius: 12,
                    fontSize: 12,
                    fontWeight: "bold",
                    textTransform: "lowercase",
                  }}
                >
                  {replayData.status.toLowerCase()}
                </span>
              </td>
            </tr>
            <tr>
              <td style={{ fontWeight: "bold", padding: "6px 0" }}>
                {t("Priority")}
              </td>
              <td>{replayData.priority}</td>
            </tr>
            <tr>
              <td style={{ fontWeight: "bold", padding: "6px 0" }}>
                {t("Category")}
              </td>
              <td>{replayData.categoryName}</td>
            </tr>
            {replayData.mediaIds && replayData.mediaIds.length > 0 && (
              <tr>
                <td style={{ fontWeight: "bold", padding: "6px 0" }}>
                  {t("Image")}
                </td>
                <td>
                  <Button variant="outlined" onClick={handleClickOpen}>
                    {t("See Image")}
                  </Button>
                </td>
              </tr>
            )}

            <Dialog open={open} onClose={handleClose} maxWidth="sm" fullScreen>
              <DialogTitle>{t("Image Preview")}</DialogTitle>
              <DialogContent>
                {seeImage ? (
                  <Box
                    component="img"
                    src={seeImage}
                    alt="Preview"
                    sx={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                ) : (
                  <Typography>{t("No image to preview")}</Typography>
                )}
              </DialogContent>
              <DialogActions>
                {/* <Button onClick={handleCancelImage}>{t("Cancel Image")}</Button> */}
                <Button onClick={() => handleClose(false)} variant="contained">
                  {t("Close")}
                </Button>
              </DialogActions>
            </Dialog>
          </tbody>
        </table>
      </div>
      <ClarificationDialog
        open={markSolvedOpen}
        fieldLabel="Mark Ticket as Solved"
        value={markSolvedText}
        onChange={setMarkSolvedText}
        onClose={() => setMarkSolvedOpen(false)}
        onSubmit={handleConfirmMarkSolved}
      />
    </div>
  );
};

export default ViewTicket;
