import React, { useEffect, useState, useRef } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Avatar,
  TextField,
  Button,
  Typography,
  Stack,
  IconButton,
} from "@mui/material";
import { deepPurple, grey } from "@mui/material/colors";
import ReplyIcon from "@mui/icons-material/Reply";
import CloseIcon from "@mui/icons-material/Close";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import {
  ClosingIssue,
  PreviewFile,
  ReplayMeassageTicket,
  UploadImges,
} from "@/lib/axiosApiServices";
import PreviewImageDialog from "../Admin/TicketReslove/PreviewImageDialog";
import { useTranslation } from "react-i18next";

const NAVY = "#e6e6e6";

export default function ReplyDialog({ open, handleToCloseReplay, data }) {
  const { t } = useTranslation();
  const [replyText, setReplyText] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const isDisabled = data?.status !== "OPEN";
  const [allComments, setAllComments] = useState([]);
  const fileInputRef = useRef(null);
  const [imageId, setImageId] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");

  useEffect(() => {
    setAllComments(data?.comments || []);
  }, [data]);

  const handleFileChange = async (event) => {
    const file = event.currentTarget.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("mediaPurpose", `ticket_response`);
    try {
      const res = await UploadImges(formData);
      setImageId(res?.data?.mediaId);
    } catch (error) {
      console.error(error);
    }
  };

  const handlePreview = async (e, mediaId) => {
    e.preventDefault();
    try {
      const result = await PreviewFile(String(mediaId));
      if (result instanceof Blob) {
        const url = URL.createObjectURL(result);
        setPreviewImage(url);
      }
      setPreviewOpen(true);
    } catch (err) {
      console.error(err);
      setPreviewOpen(true);
    }
  };

  const sendReply = async () => {
    const payload = {
      ticketId: data.ticketId,
      userId: data.createdByUserId,
      message: replyText,
      isInternal: false,
      mediaIds: imageId ? [imageId] : [],
    };
    try {
      const res = await ReplayMeassageTicket(payload);
      setReplyText("");
      setImageId(null);
      setAllComments((prev) => [...prev, res]);
    } catch (err) {
      console.error(err);
    }
  };

  const openConfirm = () => setConfirmOpen(true);
  const closeConfirm = () => setConfirmOpen(false);

  const confirmResolve = async () => {
    try {
      await ClosingIssue(data?.ticketId);
      setConfirmOpen(false);
      handleToCloseReplay();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Dialog open={open} onClose={handleToCloseReplay} maxWidth="md" fullWidth>
        <DialogTitle sx={{ p: 0, m: 0 }}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            px={2}
            py={1}
          >
            <Typography variant="h6">{data?.title}</Typography>
            <IconButton size="small" onClick={handleToCloseReplay}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent dividers>
          {allComments.length > 0 ? (
            <Stack spacing={3}>
              {allComments.map((c) => {
                const isStaff = c.commentType === "STAFF_REPLY";
                return (
                  <Box key={c.commentId} sx={{ clear: "both" }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        mb: 0.5,
                        gap: 1,
                        flexDirection: isStaff ? "row" : "row-reverse",
                      }}
                    >
                      <Avatar
                        sx={{
                          bgcolor: isStaff ? grey[500] : deepPurple[500],
                          width: 32,
                          height: 32,
                        }}
                      >
                        {isStaff ? <AccountCircleOutlinedIcon /> : "Y"}
                      </Avatar>
                      <Typography variant="caption" color="text.secondary">
                        {isStaff ? "Admin" : "You"}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        maxWidth: "75%",
                        p: 2,
                        bgcolor: NAVY,
                        color: "common.white",
                        borderRadius: 2,
                        borderTopLeftRadius: isStaff ? 0 : 16,
                        borderTopRightRadius: isStaff ? 16 : 0,
                        float: isStaff ? "left" : "right",
                        clear: "both",
                        whiteSpace: "pre-wrap",
                        wordBreak: "break-word",
                        mt: 1,
                      }}
                    >
                      <Typography variant="body2" color="black">
                        {c.message}
                      </Typography>
                      {c.mediaIds?.length > 0 && (
                        <Box sx={{ mt: 1 }}>
                          <Button
                            size="small"
                            variant="outlined"
                            onClick={(e) => handlePreview(e, c.mediaIds[0])}
                          >
                            {t("View Image")}
                          </Button>
                        </Box>
                      )}
                    </Box>
                    <Box
                      sx={{
                        mt: 0.5,
                        display: "flex",
                        justifyContent: isStaff ? "flex-start" : "flex-end",
                        clear: "both",
                      }}
                    >
                      <Typography variant="caption" color="text.secondary">
                        {new Date(c.createdAt).toLocaleString("en-IN", {
                          weekday: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </Typography>
                    </Box>
                  </Box>
                );
              })}
            </Stack>
          ) : (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: 200,
              }}
            >
              <Typography variant="body2" color="text.secondary">
                No replies yet.
              </Typography>
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2, alignItems: "center" }}>
          <Box
            sx={{ display: "flex", alignItems: "center", flexGrow: 1, gap: 1 }}
          >
            <TextField
              fullWidth
              placeholder={t("Type your reply")}
              size="small"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              disabled={isDisabled}
            />
            <Box sx={{ display: "flex", alignItems: "center" }}>
              {!imageId ? (
                <Button
                  variant="contained"
                  component="label"
                  disabled={isDisabled}
                  sx={{
                    whiteSpace: "nowrap",
                  }}
                >
                  {t("Upload Image")}
                  <input
                    ref={fileInputRef}
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </Button>
              ) : (
                <Button
                  sx={{ ml: 2, whiteSpace: "nowrap" }}
                  onClick={(e) => handlePreview(e, imageId)}
                  variant="contained"
                  disabled={isDisabled}
                >
                  {t("Preview Image")}
                </Button>
              )}
            </Box>
          </Box>

          <Button
            startIcon={<ReplyIcon />}
            onClick={sendReply}
            disabled={isDisabled || !replyText.trim()}
            variant="contained"
          >
            {t("Reply")}
          </Button>
          <Button
            color="error"
            variant="contained"
            onClick={openConfirm}
            disabled={isDisabled}
          >
            {t("Issue Resolved")}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={confirmOpen} onClose={closeConfirm} maxWidth="xs" fullWidth>
        <DialogTitle>Confirm Close</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to close this Issue?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeConfirm}>Cancel</Button>
          <Button color="error" variant="contained" onClick={confirmResolve}>
            Yes, Close
          </Button>
        </DialogActions>
      </Dialog>

      <PreviewImageDialog
        PreviewOpen={previewOpen}
        SetPreviewOpen={setPreviewOpen}
        setSeeImage={setPreviewImage}
        previewImage={previewImage}
      />
    </>
  );
}
