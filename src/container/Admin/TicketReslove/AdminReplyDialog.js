import React, { useEffect, useState } from "react";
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
} from "@mui/material";
import { deepPurple, grey } from "@mui/material/colors";
import ReplyIcon from "@mui/icons-material/Reply";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import { ClosingIssue, ReplayMeassageTicket } from "@/lib/axiosApiServices";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import { date } from "yup";

const NAVY = "#0E2A5A";

export default function ReplyDialog({ open, handleToCloseReplay, data }) {
  const [replyText, setReplyText] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const isDisabled = data?.status !== "OPEN";
  const [allComenets, setAllComenets] = useState([]);

  useEffect(() => {
    setAllComenets(data?.comments);
  }, [data]);

  const sendReply = async () => {
    const payload = {
      ticketId: data.ticketId,
      userId: data.createdByUserId,
      message: replyText,
      isInternal: false,
      mediaIds: [],
    };
    try {
      let res = await ReplayMeassageTicket(payload);
      setReplyText("");

      let data = [...allComenets];
      data.push(res);
      setAllComenets(data);
    } catch (err) {
      console.error(err);
    }
  };

  const openConfirm = () => setConfirmOpen(true);
  const closeConfirm = () => setConfirmOpen(false);
  const confirmResolve = async () => {
    try {
      const res = await ClosingIssue(data?.ticketId);
      setConfirmOpen(false);
      handleToCloseReplay();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      {/* Main Dialog */}
      <Dialog open={open} onClose={handleToCloseReplay} maxWidth="md" fullWidth>
        <DialogTitle>{data?.title}</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3}>
            {allComenets?.map((c) => {
              const isStaff = c.commentType === "STAFF_REPLY";
              return (
                <Box key={c.commentId} sx={{ clear: "both" }}>
                  {/* Avatar + label */}
                  <Box
                    sx={{
                      display: "flex",

                      alignItems: "center",
                      mb: 0.5,
                      gap: 1,
                      flexDirection: isStaff ? "row-reverse" : "row",
                    }}
                  >
                    <Avatar
                      sx={{
                        bgcolor: isStaff ? deepPurple[500] : grey[500],
                        width: 32,
                        height: 32,
                      }}
                    >
                      {isStaff ? "Y" : <AccountCircleOutlinedIcon />}
                    </Avatar>
                    <Typography variant="caption" color="text.secondary">
                      {isStaff ? "You" : "User"}
                    </Typography>
                  </Box>
                  {/* Message bubble */}
                  <Box
                    sx={{
                      maxWidth: "75%",
                      p: 2,
                      bgcolor: NAVY,
                      color: "common.white",
                      borderRadius: 2,
                      borderTopLeftRadius: isStaff ? 16 : 0,
                      borderTopRightRadius: isStaff ? 0 : 16,
                      float: isStaff ? "right" : "left",
                      clear: "both",
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-word",
                      marginTop: "10px",
                    }}
                  >
                    <Typography variant="body2">{c.message}</Typography>
                  </Box>
                  {/* Timestamp */}
                  <Box
                    sx={{
                      mt: 0.5,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: isStaff ? "flex-end" : "flex-start",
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
        </DialogContent>

        {/* Reply & Resolve Actions */}
        <DialogActions sx={{ px: 3, py: 2 }}>
          <TextField
            fullWidth
            placeholder="Type your reply…"
            size="small"
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            disabled={isDisabled}
          />
          <Button
            startIcon={<ReplyIcon />}
            onClick={sendReply}
            disabled={isDisabled || !replyText.trim()}
            variant="contained"
          >
            Reply
          </Button>
          <Button
            color="error"
            variant="contained"
            onClick={openConfirm}
            disabled={isDisabled}
          >
            Issue Closed
          </Button>
        </DialogActions>
      </Dialog>

      {/* Confirmation Dialog */}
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
    </>
  );
}
