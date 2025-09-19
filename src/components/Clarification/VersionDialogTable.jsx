import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Box,
  Button,
  Divider,
} from "@mui/material";
import {
  PreviewFile,
  versionDataIRBAClarification,
} from "@/lib/axiosApiServices";
import useNotifier from "../NotifierProvider/useNotifier";
import { useSelector } from "react-redux";
import NaaCLoader from "../NaaCLoader";

//icons
import CloseIcon from "@mui/icons-material/Close";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { useTranslation } from "react-i18next";

function FieldRenderer({ value }) {
  const [isPreviewing, setIsPreviewing] = useState(false);
  const { t } = useTranslation();
  const { notify } = useNotifier();

  const handlePreview = async (fileId, e) => {
    e.preventDefault();
    setIsPreviewing(true);

    try {
      const mediaId = String(fileId);

      if (!mediaId) {
        notify({
          message: "Invalid file reference.",
          variant: "warning",
          anchorOrigin: { vertical: "top", horizontal: "center" },
        });
        return;
      }
      const result = await PreviewFile(mediaId);
      if (result instanceof Blob) {
        const blobUrl = URL.createObjectURL(result);
        window.open(blobUrl, "_blank", "noopener,noreferrer");
      } else {
        notify({
          message: "File not available for preview.",
          variant: "warning",
          anchorOrigin: { vertical: "top", horizontal: "center" },
        });
      }
    } catch (err) {
      notify({
        message:
          err?.response?.data?.message ||
          err?.message ||
          "An unexpected server error occurred.",
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "center" },
      });
    } finally {
      setIsPreviewing(false);
    }
  };

  // 👉 check type of value
  if (typeof value === "string") {
    return <Typography variant="body2">{value}</Typography>;
  }

  if (typeof value === "number") {
    return <Typography variant="body2">{value}</Typography>;
  }

  if (value && typeof value === "object" && value.fileId) {
    return (
      <React.Fragment>
        {isPreviewing && <NaaCLoader />}
        <Button
          variant="outlined"
          size="small"
          endIcon={<OpenInNewIcon />}
          onClick={(e) => handlePreview(value.fileId, e)}
          disabled={isPreviewing}
        >
          {t("View_File")}
        </Button>
      </React.Fragment>
    );
  }

  // fallback if value is null or unexpected
  return (
    <Typography variant="body2">
      {value ? JSON.stringify(value) : "-"}
    </Typography>
  );
}

const VersionDialogTable = React.memo(
  ({
    open,
    handleClose,
    title,
    clarificationMessage,
    clarificationResponse,
    children,
    dataQuery,
    clarificationQuery,
  }) => {
    const [original, setOriginal] = useState({});
    const [clarifications, setClarifications] = useState([]);
    const { notify } = useNotifier();
    const institutionData = useSelector(
      (state) => state?.irbaClarification?.institutionData
    );
    const [loading, setLoading] = useState(false);
    const {
      status,
      viewOnly,
      number: clarificationVersion,
    } = useSelector((state) => state.irbaClarification.clarificationData);

    const getData = async () => {
      setLoading(true);
      try {
        const res = await versionDataIRBAClarification(
          dataQuery,
          clarificationQuery,
          institutionData?.instituteId
        );
        if (res?.data?.length) {
          setOriginal(res?.data[0]);
          // only keep entries where data is not null
          const filtered = res.data
            .slice(1)
            .filter((item) => item?.data !== null);
          // filtered.pop();
          setClarifications(filtered);
        }
      } catch (err) {
        notify({
          message:
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred.",
          variant: "error",
          anchorOrigin: { vertical: "top", horizontal: "center" },
        });
        setOriginal(versionData[0]);
        setClarifications(versionData.slice(1));
      } finally {
        setLoading(false);
      }
    };

    useEffect(() => {
      if (open) getData(); // fetch data only when dialog opens
    }, [open]);

    if (!open) return null; // render nothing if not open

    return (
      <Dialog open={open} fullWidth maxWidth="lg">
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6">{title}</Typography>
          <IconButton onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        {loading ? (
          <NaaCLoader />
        ) : (
          <DialogContent>
            <Table component={"table"} border={1}>
              <TableHead>
                <TableRow>
                  <TableCell>Original Data</TableCell>
                  {clarifications.map((_, index) => (
                    <TableCell key={index}>{`${
                      index + 1
                    } Clarification`}</TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                <TableRow>
                  <TableCell>
                    <FieldRenderer value={original?.data} />
                  </TableCell>

                  {clarifications.map((ele, index) => (
                    <TableCell key={index}>
                      <FieldRenderer value={ele?.data} />

                      {ele?.clarificationMessage && (
                        <Typography
                          variant="caption"
                          color="success.main"
                          display="block"
                          sx={{
                            whiteSpace: "pre-wrap",
                            wordBreak: "break-word",
                          }}
                        >
                          <u>You Asked Clarification</u>:{" "}
                          {ele.clarificationMessage}
                        </Typography>
                      )}
                      <Divider />
                      {ele?.clarificationResponse && (
                        <Typography
                          variant="caption"
                          color="error.main"
                          display="block"
                          sx={{
                            whiteSpace: "pre-wrap",
                            wordBreak: "break-word",
                          }}
                        >
                          <u>HEI Reply</u>: {ele.clarificationResponse}
                        </Typography>
                      )}
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow>
                  <TableCell colSpan={1 + clarifications.length}>
                    <Typography variant="subtitle2" gutterBottom>
                      Current Version for the clarification version{" "}
                      {clarificationVersion}
                    </Typography>
                    <Box mb={1}>{children}</Box>
                    {clarificationMessage && (
                      <Typography
                        variant="caption"
                        color="success.main"
                        display="block"
                        sx={{
                          whiteSpace: "pre-wrap",
                          wordBreak: "break-word",
                        }}
                      >
                        <u>You Asked Clarification</u>: {clarificationMessage}
                      </Typography>
                    )}
                    <Divider />
                    {clarificationResponse && (
                      <Typography
                        variant="caption"
                        color="error.main"
                        display="block"
                        sx={{
                          whiteSpace: "pre-wrap",
                          wordBreak: "break-word",
                        }}
                      >
                        <u>HEI Reply</u>:{clarificationResponse}
                      </Typography>
                    )}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </DialogContent>
        )}
      </Dialog>
    );
  }
);

export default VersionDialogTable;
