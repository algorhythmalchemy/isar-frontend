"use client";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Box,
  CircularProgress,
  IconButton,
  Pagination,
  Tooltip,
  Typography,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DownloadIcon from "@mui/icons-material/Download";
import {
  downloadPreviewFileById,
  getFilesByuserIDDashaboard,
  previewFileById,
} from "../../lib/axiosApiServices";

const UserFilesDialog = ({ open, onClose, userId }) => {
  const [fileData, setFileData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const fetchFiles = async () => {
    try {
      setLoading(true);
      const response = await getFilesByuserIDDashaboard(userId, page, pageSize);
      setFileData(response.data);
    } catch (err) {
      console.error("Error fetching user files:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) fetchFiles();
  }, [open, page]);

  const handleView = (fileId) => {
    const url = previewFileById(fileId);
    window.open(url, "_blank");
  };

  const handleDownload = (fileId) => {
    const url = downloadPreviewFileById(fileId);
    window.open(url, "_blank");
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle fontWeight={600}>Files Uploaded by {userId}</DialogTitle>
      <DialogContent dividers>
        {loading ? (
          <Box display="flex" justifyContent="center" py={4}>
            <CircularProgress />
          </Box>
        ) : fileData ? (
          <>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ backgroundColor: "#fafafa" }}>
                  <TableCell>File Name</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Purpose</TableCell>
                  <TableCell>Size (MB)</TableCell>
                  <TableCell>Uploaded On</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="center">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {fileData.content.files.map((file, i) => (
                  <TableRow key={i}>
                    <TableCell>{file?.originalFileName}</TableCell>
                    <TableCell>{file?.fileType}</TableCell>
                    <TableCell>{file?.mediaPurpose}</TableCell>
                    <TableCell>{file?.fileSize}</TableCell>
                    <TableCell>
                      {new Date(file?.createdAt).toLocaleString()}
                    </TableCell>
                    <TableCell>{file?.approvalStatus}</TableCell>

                    <TableCell align="center">
                      <Tooltip title="View PDF">
                        <IconButton
                          size="small"
                          onClick={() => handleView(file?.mediaVersionId)}
                        >
                          <VisibilityIcon color="primary" fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      {/* <Tooltip title="Download">
                        <IconButton
                          size="small"
                          onClick={() => handleDownload(file.mediaId)}
                        >
                          <DownloadIcon color="action" fontSize="small" />
                        </IconButton>
                      </Tooltip> */}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {/* Pagination inside dialog */}
            <Box display="flex" justifyContent="center" mt={2}>
              <Pagination
                count={fileData.totalPages}
                page={page}
                onChange={(e, val) => setPage(val)}
                color="primary"
              />
            </Box>
          </>
        ) : (
          <Typography>No files found for this user.</Typography>
        )}
      </DialogContent>
      <DialogActions>
        <Button
          onClick={() => {
            onClose();
            setPage(1);
          }}
          color="inherit"
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UserFilesDialog;
