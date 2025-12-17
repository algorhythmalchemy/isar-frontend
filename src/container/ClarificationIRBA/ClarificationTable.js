import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Typography,
  Box,
  tableCellClasses,
  styled,
  Grid,
} from "@mui/material";
import {
  createClarification,
  getListOfAllExtensions,
} from "@/lib/axiosApiServices";
import { useSelector } from "react-redux";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import {
  getClarificationStatusLabel,
  STATUS_CLARIFICATIONS,
  STATUS_INSTITUTE,
} from "@/components/Clarification/clarificationConstants";
import InstitutionActionButtons from "./InstitutionActionButtons";
import HistoryIcon from "@mui/icons-material/History";
import MoreTimeIcon from "@mui/icons-material/MoreTime";
import { useTranslation } from "react-i18next";
import ExtensionDailog from "./ExtensionDailog";
import { borderRadius } from "@mui/system/borders";
const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#EBEAEA",
    color: "#606060",
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
    color: "#000",
    fontWeight: "600",
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: "#fff",
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

const ClarificationTable = ({
  data = [],
  onClarify = () => {},
  onView = () => {},
  onViewSummary = () => {},
  onReopen = () => {},
  onSubmitted = () => {},
  onReview = () => {},
  getInitData = () => {},
  onCheckHistory = () => {},
}) => {
  const [isCreatedRequired, setIsCreatedRequired] = useState(false);
  const [loading, setLoading] = useState(false);
  const { notify } = useNotifier();
  const { t } = useTranslation();
  const institutionData = useSelector(
    (state) => state?.irbaClarification?.institutionData
  );
  const [openExtention, setOpenExtention] = useState(false);
  const [extentionData, setExtentionData] = useState({});
  const [extensionsByClarification, setExtensionsByClarification] = useState(
    {}
  );

  useEffect(() => {
    if (!Array.isArray(data)) return;

    const hasCreated = data.some(
      (item) => item.status === STATUS_CLARIFICATIONS?.CREATE
    );
    const hasRequired = data.some(
      (item) => item.status === STATUS_CLARIFICATIONS?.REQUIRED
    );
    const hasSubmitted = data.some(
      (item) => item.status === STATUS_CLARIFICATIONS?.SUBMITTED
    );
    const hasClosed = data.some(
      (item) => item.status === STATUS_CLARIFICATIONS?.CLOSED
    );
    setIsCreatedRequired(
      !hasCreated && !hasRequired && !hasSubmitted && hasClosed
    );
  }, [data]);

  useEffect(() => {
    if (!institutionData?.instituteId || !Array.isArray(data)) return;

    const fetchExtensionsForAll = async () => {
      try {
        setLoading(true);

        const promises = data.map((clarification) =>
          getListOfAllExtensions(institutionData.instituteId, clarification.id)
        );

        const results = await Promise.all(promises);

        const extensionsMap = {};

        data.forEach((clarification, idx) => {
          const response = results[idx];
          const extensions = response?.data || [];

          extensionsMap[clarification.id] = extensions;
        });

        setExtensionsByClarification(extensionsMap);
      } catch (error) {
        console.error("Error fetching extensions:", error);
        notify({
          message: t("Error_fetching_extensions"),
          variant: "error",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchExtensionsForAll();
  }, [data, institutionData]);

  const handleCreateClarification = () => {
    if (institutionData) {
      setLoading(true);

      createClarification(
        institutionData?.instituteId,
        institutionData?.orgType
      )
        .then((res) => {
          if (res) {
            notify({
              message: ` ${res?.message}`,
              variant: "success",
              anchorOrigin: {
                vertical: "top",
                horizontal: "center",
              },
            });

            if (res?.data) {
              getInitData();
            }
          }
        })
        .catch((err) => {
          notify({
            message: ` ${
              err?.response?.data?.message ||
              err?.message ||
              err ||
              "An unexpected server error occurred."
            }`,
            variant: "error",
            anchorOrigin: {
              vertical: "top",
              horizontal: "center",
            },
          });
          if (err?.response?.data?.description) {
            notify({
              message: ` ${err?.response?.data?.description}`,
              variant: "info",
              anchorOrigin: {
                vertical: "top",
                horizontal: "center",
              },
            });
          }
        })
        .finally(() => {
          setLoading(false);
        });
    }
  };

  const renderActionButton = (row) => {
    let primaryButton;

    switch (row.status) {
      case STATUS_CLARIFICATIONS?.CREATE:
        primaryButton = (
          <Button
            sx={{ borderRadius: 2 }}
            variant="contained"
            color="primary"
            size="medium"
            onClick={() => onClarify(row)}
            loading={loading}
          >
            {t("Add")}
          </Button>
        );
        break;
      case STATUS_CLARIFICATIONS?.REQUIRED:
        primaryButton = null;
        break;

      case STATUS_CLARIFICATIONS?.SUBMITTED:
        primaryButton = (
          <Button
            sx={{ borderRadius: 2 }}
            variant="contained"
            color="info"
            size="medium"
            onClick={() => onReview(row)}
            loading={loading}
          >
            {t("Review")}
          </Button>
        );
        break;
      case STATUS_CLARIFICATIONS?.REVIEW:
        /*  primaryButton = (
          <Button
            variant="contained"
            color="success"
            size="small"
            onClick={() => onReopen(row)}
            loading={loading}
          >
            RE-CHECK
          </Button>
        ); */
        primaryButton = null;
        break;
      case STATUS_CLARIFICATIONS?.CLOSED:
        // primaryButton = (
        //   <Button
        //     variant="outlined"
        //     color="info"
        //     size="small"
        //     onClick={() => onView(row)}
        // loading={loading}
        //   >
        //     View
        //   </Button>
        // );
        primaryButton = null;
        break;
      default:
        primaryButton = <Typography variant="body2">-NA—</Typography>;
        break;
    }

    return (
      <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
        {primaryButton}
        {/* Show summary button for all statuses except a new one */}
        {row.status !== STATUS_CLARIFICATIONS?.CREATE && (
          <Button
            sx={{ borderRadius: 2 }}
            variant="outlined"
            color="secondary"
            size="medium"
            onClick={() => onViewSummary(row)}
            loading={loading}
          >
            {t("View_Summary")}
          </Button>
        )}
      </Box>
    );
  };

  // const renderActionButton = (row) => {
  //   switch (row.status) {
  //     case STATUS_CLARIFICATIONS?.CREATE:
  //       return (
  //         <Button
  //           variant="contained"
  //           color="primary"
  //           size="small"
  //           onClick={() => onClarify(row)}
  //         >
  //           Clarify
  //         </Button>
  //       );
  //     case STATUS_CLARIFICATIONS?.CLOSED:
  //       return (
  //         <Button
  //           variant="outlined"
  //           color="info"
  //           size="small"
  //           onClick={() => onView(row)}
  //         >
  //           View
  //         </Button>
  //       );
  //     case STATUS_CLARIFICATIONS?.SUBMITTED:
  //       return (
  //         <Button
  //           variant="contained"
  //           color="info"
  //           size="small"
  //           onClick={() => onReview(row)}
  //         >
  //           Review
  //         </Button>
  //       );
  //     case STATUS_CLARIFICATIONS?.REVIEW:
  //       return (
  //         <Button
  //           variant="contained"
  //           color="success"
  //           size="small"
  //           onClick={() => onReopen(row)}
  //         >
  //           RE-CHECK
  //         </Button>
  //       );
  //     case STATUS_CLARIFICATIONS?.REQUIRED:
  //       return (
  //         <Button
  //           variant="contained"
  //           color="success"
  //           size="small"
  //           onClick={() => onSubmitted(row)}
  //         >
  //           Submited
  //         </Button>
  //       );
  //     default:
  //       return <Typography variant="body2">-NA—</Typography>;
  //   }
  // };

  const handleExtend = (row) => {
    const extensions = extensionsByClarification[row.id] || [];

    if (extensions.length > 0) {
      const latest = extensions[0];

      // if (latest?.extensionStatus !== "pending") {
      //   notify({
      //     message: t("This extension has already been processed."),
      //     variant: "info",
      //   });
      //   return;
      // }

      const extensionId = latest._id;
      setExtentionData({ ...row, extensionId });
      setOpenExtention(true);
    } else {
      notify({
        message: t("No extension request found."),
        variant: "warning",
      });
    }
  };

  return (
    <>
      <TableContainer sx={{ borderRadius: 2 }}>
        <Paper sx={{ borderRadius: 2, mt: 2 }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <StyledTableCell>
                  <strong>{t("Number")}</strong>
                </StyledTableCell>
                <StyledTableCell>
                  <strong>{t("Status")}</strong>
                </StyledTableCell>
                <StyledTableCell>
                  <strong>{t("Created_At")}</strong>
                </StyledTableCell>
                <StyledTableCell>
                  <strong>{t("Updated_At")}</strong>
                </StyledTableCell>
                <StyledTableCell align="center">
                  <strong>{t("Actions")}</strong>
                </StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data?.length > 0 &&
                data.map((row, index) => (
                  <StyledTableRow key={row.id}>
                    <StyledTableCell>{row.number}</StyledTableCell>
                    <StyledTableCell>
                      {t(`${getClarificationStatusLabel(row.status)}`)}
                    </StyledTableCell>
                    <StyledTableCell>{row.createdAt}</StyledTableCell>
                    <StyledTableCell>{row.updatedAt}</StyledTableCell>
                    <StyledTableCell align="center">
                      <Grid
                        container
                        spacing={2}
                        alignItems={"center"}
                        justifyContent={"center"}
                      >
                        <Grid size="auto"> {renderActionButton(row)}</Grid>
                        <Grid size="auto">
                          {(row?.status === STATUS_CLARIFICATIONS?.SUBMITTED ||
                            row?.status === STATUS_CLARIFICATIONS?.REQUIRED ||
                            row?.status === STATUS_CLARIFICATIONS?.REVIEW ||
                            row?.status === STATUS_CLARIFICATIONS?.CLOSED) &&
                            index === data.length - 1 && (
                              <Button
                                sx={{ borderRadius: 2 }}
                                variant="outlined"
                                color="primary"
                                size="medium"
                                onClick={() => onCheckHistory(row)}
                                startIcon={<HistoryIcon />}
                                loading={loading}
                              >
                                {t("Change_Log")}
                              </Button>
                            )}
                        </Grid>
                        {row?.status === STATUS_CLARIFICATIONS?.REQUIRED &&
                          row?.pendingExtentionRequestData && (
                            <Grid size="auto">
                              <Button
                                sx={{ borderRadius: 2 }}
                                variant="contained"
                                color="warning"
                                size="medium"
                                onClick={() => handleExtend(row)}
                                startIcon={<MoreTimeIcon />}
                                loading={loading}
                              >
                                {t("Extend")}
                              </Button>
                            </Grid>
                          )}

                        {row?.status === STATUS_CLARIFICATIONS?.CLOSED &&
                          index === data.length - 1 && (
                            <Grid size="auto">
                              <InstitutionActionButtons
                                institution={institutionData}
                                getInitData={getInitData}
                                clarificationVer={row?.number}
                              />
                            </Grid>
                          )}
                      </Grid>
                    </StyledTableCell>
                  </StyledTableRow>
                ))}
            </TableBody>
          </Table>
          {institutionData?.status === STATUS_INSTITUTE?.INPROGRESS &&
            isCreatedRequired && (
              <Box display={"flex"} justifyContent={"center"} my={2} gap={1}>
                {data?.length < 3 && (
                  <Button
                    variant="contained"
                    size="small"
                    onClick={handleCreateClarification}
                    color="warning"
                    sx={{ textTransform: "capitalize", mx: 2 }}
                  >
                    {t("Start_Clarification")}
                  </Button>
                )}
              </Box>
            )}
          {/* {institutionData?.status === STATUS_INSTITUTE?.COMPLETED && (
        <Box display={"flex"} justifyContent={"center"} my={2}>
          <Typography color="success">
            Clarification is &quot;{institutionData?.status}&quot;
          </Typography>
        </Box>
      )} */}
        </Paper>
      </TableContainer>
      {openExtention && extentionData && (
        <ExtensionDailog
          open={openExtention}
          setOpen={setOpenExtention}
          data={extentionData}
          clearData={() => {
            setExtentionData({});
          }}
        />
      )}
    </>
  );
};

export default ClarificationTable;
