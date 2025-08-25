import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Box,
  CircularProgress,
  TablePagination,
  TextField,
  InputAdornment,
  IconButton,
  Tooltip,
  useTheme,
  useMediaQuery,
  Button,
  Chip,
  Card,
  styled,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Select,
  MenuItem,
} from "@mui/material";
import {
  Search as SearchIcon,
  Close as CloseIcon,
  Info as InfoIcon,
} from "@mui/icons-material";
import dayjs from "dayjs";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import { useAuth } from "@/context/AuthContext";
import { useDispatch } from "react-redux";
import {
  dummyInstitutesData,
  dummyInstituteReviewerData,
} from "@/utils/dummyData";
import {
  getUserInfo,
  getISARAssignedInstitutes,
  getListOfInstituteToBeReviewed,
  assignReviewer,
} from "@/lib/axiosApiServices";
import * as Yup from "yup";
import { Formik, Form } from "formik";
import { setLoader } from "@/store/uiHelperSlice";
import { useTranslation } from "react-i18next";

const USE_DUMMY_DATA = false;

const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: 12,
  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
  transition: "transform 0.3s, box-shadow 0.3s",
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
  },
}));

const AssignedInstitutes = () => {
  const { t } = useTranslation();
  const { userInfo } = useAuth();
  const [selectedInstituteId, setSelectedInstituteId] = useState("");
  const [selectedInstituteName, setSelectedInstituteName] = useState("");
  const [reviewers, setReviewers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState("");
  const [order, setOrder] = useState("desc");
  const [orderBy, setOrderBy] = useState("lastActivityDate");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedReviewer, setSelectedReviewer] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const dispatch = useDispatch();
  const { notify } = useNotifier();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const reviewerSchema = Yup.object().shape({
    reviewer1: Yup.string().required("Reviewer 1 is required"),
    reviewer2: Yup.string()
      .required("Reviewer 2 is required")
      .notOneOf(
        [Yup.ref("reviewer1")],
        "Reviewer 1 and Reviewer 2 cannot be the same"
      ),
  });

  const fetchReviewers = async () => {
    try {
      dispatch(setLoader(true));
      setLoading(true);
      setError(null);

      if (USE_DUMMY_DATA) {
        setReviewers(dummyInstitutesData);
      } else {
        const username = userInfo?.sub;
        const response = await getISARAssignedInstitutes(username);
        if (response?.data) setReviewers(response.data);
      }
    } catch (error) {
      setError(error?.message || t("An unexpected server error occurred."));
      notify({
        message: error?.message || t("An unexpected server error occurred."),
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "right",
        },
      });
    } finally {
      dispatch(setLoader(false));
      setLoading(false);
    }
  };

  const fetchReviewerDetails = async (
    teamleadId,
    instituteId,
    instituteName
  ) => {
    try {
      setDetailsLoading(true);
      setSelectedInstituteId(instituteId);
      setSelectedInstituteName(instituteName);

      const userDetails = await getUserInfo();

      if (USE_DUMMY_DATA) {
        setSelectedReviewer(dummyInstituteReviewerData);
        setDialogOpen(true);
      } else {
        const orgId = userDetails.data.orgId;
        const response = await getListOfInstituteToBeReviewed(
          orgId,
          teamleadId
        );
        setSelectedReviewer(response?.data || []);
        setDialogOpen(true);
      }
    } catch (err) {
      notify({
        message: err?.message || t("Failed to load reviewer details."),
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "right",
        },
      });
    } finally {
      setDetailsLoading(false);
    }
  };

  useEffect(() => {
    if (USE_DUMMY_DATA) {
      fetchReviewers();
    } else {
      if (userInfo?.sub) fetchReviewers();
    }
  }, [userInfo]);

  const stableSort = (array, comparator) => {
    const stabilized = array.map((el, idx) => [el, idx]);
    stabilized.sort((a, b) => {
      const orderCmp = comparator(a[0], b[0]);
      if (orderCmp !== 0) return orderCmp;
      return a[1] - b[1];
    });
    return stabilized.map((el) => el[0]);
  };

  const getComparator = (order, orderBy) =>
    order === "desc"
      ? (a, b) => descendingComparator(a, b, orderBy)
      : (a, b) => -descendingComparator(a, b, orderBy);

  const descendingComparator = (a, b, orderBy) => {
    if (a[orderBy] === undefined || a[orderBy] === null) return 1;
    if (b[orderBy] === undefined || b[orderBy] === null) return -1;

    if (b[orderBy] < a[orderBy]) return -1;
    if (b[orderBy] > a[orderBy]) return 1;
    return 0;
  };

  const handleChangePage = (_, newPage) => setPage(newPage);

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setPage(0);
  };

  const filteredReviewers = reviewers.filter(
    (r) =>
      r.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.reviewerId?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedReviewers = stableSort(
    filteredReviewers,
    getComparator(order, orderBy)
  );

  const formatDate = (dateStr) =>
    dateStr ? dayjs(dateStr).format("DD/MM/YYYY hh:mm A") : "-";

  return (
    <>
      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "60vh",
          }}
        >
          <Box textAlign="center">
            <CircularProgress size={60} thickness={4} />
            <Typography variant="h6" mt={2} color="textSecondary">
              {t("Loading reviewers...")}
            </Typography>
          </Box>
        </Box>
      ) : error ? (
        <StyledCard sx={{ p: 4, textAlign: "center" }}>
          <Box color={theme.palette.error.main} mb={2}>
            <InfoIcon fontSize="large" />
          </Box>
          <Typography color="textSecondary" component="p" sx={{ mb: 2 }}>
            {error}
          </Typography>

          <Button
            variant="contained"
            onClick={() => fetchReviewers()}
            sx={{ mt: 2 }}
          >
            {t("Retry")}
          </Button>
        </StyledCard>
      ) : (
        <Box sx={{ width: "100%" }}>
          <Box
            sx={{
              mb: 4,
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              justifyContent: "space-between",
              alignItems: isMobile ? "flex-start" : "center",
              gap: 2,
            }}
          >
            <Typography variant="h4" component="h1" fontWeight="bold">
              {t("Assign Reviewers to Institute")}
            </Typography>
            <Box
              sx={{ display: "flex", gap: 2, width: isMobile ? "100%" : 300 }}
            >
              <TextField
                placeholder={t("Search reviewer")}
                variant="outlined"
                size="small"
                value={searchTerm}
                onChange={handleSearch}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: searchTerm && (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={() => setSearchTerm("")}
                        edge="end"
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </InputAdornment>
                  ),
                  sx: {
                    borderRadius: 2,
                    backgroundColor: theme.palette.background.paper,
                  },
                }}
              />
            </Box>
          </Box>

          <StyledCard>
            <TableContainer component={Paper} sx={{ maxHeight: 600 }}>
              <Table stickyHeader aria-label="reviewers-table" size="medium">
                <TableHead>
                  <TableRow>
                    <TableCell>{t("Institute Name")}</TableCell>
                    <TableCell>{t("Aishe_ID")}</TableCell>
                    <TableCell>{t("Org Type")}</TableCell>
                    <TableCell>{t("Status")}</TableCell>
                    <TableCell>{t("Assignment Date")}</TableCell>
                    <TableCell>{t("Due Date")}</TableCell>
                    <TableCell align="center">{t("Actions")}</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {reviewers.length > 0 ? (
                    reviewers
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((institute) => (
                        <TableRow
                          key={institute.instituteId}
                          hover
                          sx={{
                            cursor: "pointer",
                            "&:hover": {
                              backgroundColor: theme.palette.action.hover,
                              transform: "scale(1.01)",
                              transition: "all 0.2s ease-in-out",
                            },
                          }}
                        >
                          <TableCell>{institute.firstName}</TableCell>
                          <TableCell>{institute.aisheId}</TableCell>
                          <TableCell>{institute.orgType}</TableCell>
                          <TableCell>
                            <Chip
                              label={institute.status}
                              color={
                                institute.status === "ASSIGNED"
                                  ? "primary"
                                  : institute.status === "COMPLETED"
                                  ? "success"
                                  : "warning"
                              }
                              size="small"
                            />
                          </TableCell>
                          <TableCell>
                            {formatDate(institute.assignmentDate)}
                          </TableCell>
                          <TableCell>{formatDate(institute.dueDate)}</TableCell>
                          <TableCell align="center">
                            <Tooltip title={t("View Details")}>
                              <Button
                                size="small"
                                variant="outlined"
                                onClick={() =>
                                  fetchReviewerDetails(
                                    userInfo?.sub,
                                    institute.instituteId,
                                    institute.firstName
                                  )
                                }
                                sx={{
                                  borderRadius: "50px",
                                  textTransform: "none",
                                  transition: "all 0.2s ease-in-out",
                                  "&:hover": {
                                    backgroundColor: theme.palette.primary.main,
                                    color: theme.palette.primary.contrastText,
                                    transform: "scale(1.05)",
                                  },
                                }}
                              >
                                {t("Details")}
                              </Button>
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                        <Typography>{t("No institutes found")}</Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={sortedReviewers.length}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={{
                borderTop: `1px solid ${theme.palette.divider}`,
                "& .MuiTablePagination-toolbar": { p: 2 },
              }}
            />
          </StyledCard>

          {/* Details Dialog */}
          <Dialog
            open={dialogOpen}
            onClose={() => setDialogOpen(false)}
            maxWidth="lg"
            fullWidth
          >
            <DialogTitle
              sx={{
                textAlign: "center",
                fontWeight: "bold",
                color: "primary.main",
              }}
            >
              <em>
                {selectedInstituteName ? ` ${selectedInstituteName}` : ""}
              </em>
            </DialogTitle>

            <Formik
              initialValues={{ reviewer1: "", reviewer2: "" }}
              validationSchema={reviewerSchema}
              onSubmit={async (values, { setSubmitting }) => {
                try {
                  dispatch(setLoader(true));
                  const coordinatorDetails = await getUserInfo();
                  const teamLeadId = userInfo?.sub;

                  const payload = {
                    orgId: coordinatorDetails.data.orgId,
                    instituteId: selectedInstituteId,
                    teamLeadId,
                    reviewer1: values.reviewer1,
                    reviewer2: values.reviewer2,
                  };

                  await assignReviewer(payload);

                  notify({
                    message: t("Reviewer assigned successfully."),
                    variant: "success",
                    anchorOrigin: { vertical: "bottom", horizontal: "right" },
                  });

                  setDialogOpen(false);
                } catch (err) {
                  notify({
                    message: err?.message || t("Failed to assign reviewers."),
                    variant: "error",
                    anchorOrigin: { vertical: "bottom", horizontal: "right" },
                  });
                } finally {
                  dispatch(setLoader(false));
                  setSubmitting(false);
                }
              }}
            >
              {({ values, errors, touched, handleChange, isSubmitting }) => (
                <Form>
                  <DialogContent dividers>
                    {detailsLoading ? (
                      <Box display="flex" justifyContent="center" py={3}>
                        <CircularProgress />
                      </Box>
                    ) : (
                      <TableContainer component={Paper}>
                        <Table>
                          <TableHead>
                            <TableRow
                              sx={{
                                backgroundColor: "grey.800", // dark background
                                "& th": {
                                  color: "common.white", // make all header cells white
                                  fontWeight: "bold",
                                },
                                transition: "all 0.2s ease-in-out",
                                "&:hover": {
                                  backgroundColor: "grey.700", // slightly lighter on hover
                                },
                              }}
                            >
                              <TableCell>{t("Reviewer")}</TableCell>
                              <TableCell>
                                {t("Institutes assigned to Reviewer 1")}
                              </TableCell>
                              <TableCell>
                                {t("Institutes assigned to Reviewer 2")}
                              </TableCell>
                              <TableCell>{t("Select Reviewer")}</TableCell>
                            </TableRow>
                          </TableHead>

                          <TableBody>
                            {(USE_DUMMY_DATA
                              ? dummyInstituteReviewerData
                              : selectedReviewer
                            )?.map((reviewer) => (
                              <TableRow key={reviewer.reviewerId}>
                                <TableCell>{reviewer.reviewerUserId}</TableCell>
                                <TableCell>{reviewer.reviewer1Count}</TableCell>
                                <TableCell>{reviewer.reviewer2Count}</TableCell>
                                <TableCell>
                                  <Select
                                    value={
                                      values.reviewer1 === reviewer.reviewerId
                                        ? "reviewer1"
                                        : values.reviewer2 ===
                                          reviewer.reviewerId
                                        ? "reviewer2"
                                        : ""
                                    }
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      if (val === "reviewer1") {
                                        handleChange({
                                          target: {
                                            name: "reviewer1",
                                            value: reviewer.reviewerId,
                                          },
                                        });
                                        if (
                                          values.reviewer2 ===
                                          reviewer.reviewerId
                                        ) {
                                          handleChange({
                                            target: {
                                              name: "reviewer2",
                                              value: "",
                                            },
                                          });
                                        }
                                      } else if (val === "reviewer2") {
                                        handleChange({
                                          target: {
                                            name: "reviewer2",
                                            value: reviewer.reviewerId,
                                          },
                                        });
                                        if (
                                          values.reviewer1 ===
                                          reviewer.reviewerId
                                        ) {
                                          handleChange({
                                            target: {
                                              name: "reviewer1",
                                              value: "",
                                            },
                                          });
                                        }
                                      } else {
                                        if (
                                          values.reviewer1 ===
                                          reviewer.reviewerId
                                        ) {
                                          handleChange({
                                            target: {
                                              name: "reviewer1",
                                              value: "",
                                            },
                                          });
                                        }
                                        if (
                                          values.reviewer2 ===
                                          reviewer.reviewerId
                                        ) {
                                          handleChange({
                                            target: {
                                              name: "reviewer2",
                                              value: "",
                                            },
                                          });
                                        }
                                      }
                                    }}
                                    displayEmpty
                                    size="small"
                                    sx={{ minWidth: 140 }}
                                  >
                                    <MenuItem value="">
                                      {t("Select Reviewer")}
                                    </MenuItem>
                                    <MenuItem
                                      value="reviewer1"
                                      disabled={
                                        values.reviewer1 !== "" &&
                                        values.reviewer1 !== reviewer.reviewerId
                                      }
                                    >
                                      {t("Reviewer 1")}
                                    </MenuItem>
                                    <MenuItem
                                      value="reviewer2"
                                      disabled={
                                        values.reviewer2 !== "" &&
                                        values.reviewer2 !== reviewer.reviewerId
                                      }
                                    >
                                      {t("Reviewer 2")}
                                    </MenuItem>
                                  </Select>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    )}

                    {/* Safe error rendering */}
                    <Box mt={2}>
                      {typeof errors.reviewer1 === "string" &&
                        touched.reviewer1 && (
                          <Typography color="error">
                            {errors.reviewer1}
                          </Typography>
                        )}
                      {typeof errors.reviewer2 === "string" &&
                        touched.reviewer2 && (
                          <Typography color="error">
                            {errors.reviewer2}
                          </Typography>
                        )}
                    </Box>
                  </DialogContent>

                  <DialogActions sx={{ justifyContent: "center", gap: 2 }}>
                    <Button
                      type="submit"
                      variant="contained"
                      color="success"
                      sx={{ borderRadius: "50px", px: 3 }}
                      disabled={
                        isSubmitting || !values.reviewer1 || !values.reviewer2
                      }
                    >
                      {t("Assign Reviewer")}
                    </Button>

                    <Button
                      onClick={() => setDialogOpen(false)}
                      variant="outlined"
                      color="error"
                      sx={{ borderRadius: "50px", px: 3 }}
                    >
                      {t("Close")}
                    </Button>
                  </DialogActions>
                </Form>
              )}
            </Formik>
          </Dialog>
        </Box>
      )}
    </>
  );
};

export default AssignedInstitutes;
