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
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { versionDataIRBAClarification } from "@/lib/axiosApiServices";
import useNotifier from "../NotifierProvider/useNotifier";
import { useSelector } from "react-redux";
import NaaCLoader from "../NaaCLoader";

const VersionDialogTable = React.memo(
  ({
    open,
    handleClose,
    title,
    versionData = [],
    clarificationMessage,
    clarificationResponse,
    children,
    fieldId,
  }) => {
    const [original, setOriginal] = useState({});
    const [clarifications, setClarifications] = useState([]);
    const { notify } = useNotifier();
    const institutionData = useSelector(
      (state) => state?.irbaClarification?.institutionData
    );
    const [loading, setLoading] = useState(false);

    const getData = async () => {
      setLoading(true);
      try {
        const res = await versionDataIRBAClarification(
          fieldId,
          institutionData?.instituteId
        );
        if (res?.data?.length) {
          setOriginal(res?.data[0]);
          // only keep entries where data is not null
          const filtered = res.data
            .slice(1)
            .filter((item) => item?.data !== null);
          setClarifications(filtered);
        } else {
          setOriginal(versionData[0]);
          setClarifications(versionData.slice(1));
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
      <Dialog open={open} fullWidth maxWidth="md">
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
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Original</TableCell>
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
                    <Typography variant="body2">
                      {original?.data || "-"}
                    </Typography>
                  </TableCell>

                  {clarifications.map((ele, index) => (
                    <TableCell key={index}>
                      <Typography variant="body2">
                        {ele?.data || "-"}
                      </Typography>
                      {ele?.clarificationMessage && (
                        <Typography
                          variant="caption"
                          color="primary.main"
                          display="block"
                        >
                          Clarification: {ele.clarificationMessage}
                        </Typography>
                      )}
                      {ele?.clarificationResponse && (
                        <Typography
                          variant="caption"
                          color="error.main"
                          display="block"
                        >
                          HEI Reply: {ele.clarificationResponse}
                        </Typography>
                      )}
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow>
                  <TableCell colSpan={1 + clarifications.length}>
                    <Typography variant="subtitle2" gutterBottom>
                      Current Version
                    </Typography>
                    <Box mb={1}>{children}</Box>
                    {clarificationMessage && (
                      <Typography
                        variant="caption"
                        color="warning.main"
                        display="block"
                      >
                        Clarification: {clarificationMessage}
                      </Typography>
                    )}
                    {clarificationResponse && (
                      <Typography
                        variant="caption"
                        color="error.main"
                        display="block"
                      >
                        HEI Reply: {clarificationResponse}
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
