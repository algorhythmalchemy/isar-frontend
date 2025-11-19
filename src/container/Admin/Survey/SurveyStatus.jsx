// Updated SurveyStatus component with theme-based colors and removed unused code

"use client";

import { useEffect, useState, useRef } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Button,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  CircularProgress,
  Typography,
  Box,
  IconButton,
  Divider,
  Paper,
  useTheme,
} from "@mui/material";

import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

import {
  getSurveySummary,
  getFormSummary,
  getFormByUserType,
  getTextResponses,
} from "@/lib/axiosApiServices";

const SurveyStatus = ({ instituteId }) => {
  const theme = useTheme();

  const PieChartColors = [
    theme.palette.primary.main,
    theme.palette.success.main,
    theme.palette.warning.main,
    theme.palette.error.main,
    theme.palette.secondary.main,
  ];

  const [data, setData] = useState(null);
  const [formSummary, setFormSummary] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingForm, setLoadingForm] = useState(false);
  const [formClicked, setFormClicked] = useState(false);
  const summaryRef = useRef(null);
  const [hasError, setHasError] = useState(false);
  const [showCharts, setShowCharts] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [textAnswers, setTextAnswers] = useState([]);
  const [modalTitle, setModalTitle] = useState("");
  const [loadingTextAnswers, setLoadingTextAnswers] = useState(false);

  useEffect(() => {
    let mounted = true;
    const fetchSurveyData = async () => {
      try {
        const resp = await getSurveySummary(instituteId);
        if (!mounted) return;
        setData(resp.data);
      } catch (err) {
        console.error("Error fetching survey data:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    if (instituteId) fetchSurveyData();
    return () => {
      mounted = false;
    };
  }, [instituteId]);

  if (!instituteId) return null;
  if (loading)
    return (
      <Box display="flex" justifyContent="center" p={3}>
        <CircularProgress size={30} />
      </Box>
    );
  if (!data) return <Typography p={2}>No survey data found.</Typography>;

  const handleFormClick = async (userType) => {
    setFormClicked(true);
    setFormSummary([]);
    setHasError(false);
    setLoadingForm(true);
    setShowCharts(false);

    try {
      const formRes = await getFormByUserType(userType);
      const formData = formRes?.data;
      if (!formData || formData.length === 0) throw new Error();

      const formId = formData[0].id;
      const response = await getFormSummary({ instituteId, formId, userType });

      if (response?.success && Array.isArray(response.data)) {
        setFormSummary(response.data);
      } else {
        setFormSummary([]);
        setHasError(true);
      }
      setTimeout(
        () => summaryRef.current?.scrollIntoView({ behavior: "smooth" }),
        200
      );
    } catch (err) {
      console.error("Error fetching form summary:", err);
      setFormSummary([]);
      setHasError(true);
    } finally {
      setLoadingForm(false);
    }
  };

  const handleViewTextAnswers = async (question) => {
    if (!question.viewAnswersEndpoint) return;
    setLoadingTextAnswers(true);
    setShowModal(true);
    setModalTitle(question.text);

    try {
      const res = await getTextResponses(question.viewAnswersEndpoint);
      setTextAnswers(res?.data?.data || []);
    } catch (err) {
      console.error("Error fetching text responses:", err);
      setTextAnswers([]);
    } finally {
      setLoadingTextAnswers(false);
    }
  };

  const renderStatusCard = (type) => {
    const total = data?.userTypeCounts[type] || 0;
    const responded = data?.userTypeStatusCounts[type]?.RESPONDED || 0;
    const notResponded = total - responded;

    return (
      <Card sx={{ boxShadow: 3, width: "100%" }}>
        <CardHeader
          title={
            <Typography variant="subtitle1" fontWeight="bold">
              {type.charAt(0) + type.slice(1).toLowerCase()} Users
            </Typography>
          }
          action={
            <Chip label={`Total: ${total}`} variant="outlined" size="small" />
          }
          sx={{ pb: 1 }}
        />
        <CardContent>
          <Box display="flex" justifyContent="space-between" mb={2}>
            <Box display="flex" alignItems="center" gap={0.5}>
              <CheckCircleOutlineIcon color="success" sx={{ fontSize: 18 }} />
              <Typography variant="body2" color="success.main">
                Responded: {responded}
              </Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={0.5}>
              <CancelOutlinedIcon color="error" sx={{ fontSize: 18 }} />
              <Typography variant="body2" color="error.main">
                Not Responded: {notResponded}
              </Typography>
            </Box>
          </Box>
          <Button
            variant="contained"
            fullWidth
            onClick={() => handleFormClick(type)}
          >
            View {type} Summary
          </Button>
        </CardContent>
      </Card>
    );
  };

  const renderFormSummary = () => {
    if (!formClicked) return null;

    return (
      <Box ref={summaryRef} mt={3}>
        {formSummary.length > 0 && (
          <Button
            variant="outlined"
            onClick={() => setShowCharts(!showCharts)}
            startIcon={
              showCharts ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />
            }
            sx={{ mb: 2 }}
          >
            {showCharts ? "Hide Charts" : "Show Charts"}
          </Button>
        )}

        {loadingForm ? (
          <Box display="flex" justifyContent="center" p={3}>
            <CircularProgress size={30} />
          </Box>
        ) : hasError || !formSummary.length ? (
          <Typography>No summary available for this user type.</Typography>
        ) : (
          formSummary.map((q, index) => {
            if (q.questionType === "TEXT") {
              return (
                <Card key={q.questionId} sx={{ my: 2 }}>
                  <CardHeader title={`Q${index + 1}. ${q.text}`} />
                  <CardContent>
                    {q.responseCount === 0 ? (
                      <Typography>No responses yet.</Typography>
                    ) : (
                      <Box
                        display="flex"
                        justifyContent="space-between"
                        alignItems="center"
                      >
                        <Typography>
                          Responses received: <b>{q.responseCount}</b>
                        </Typography>
                        {q.hasTextAnswers && (
                          <Button
                            size="small"
                            variant="contained"
                            onClick={() => handleViewTextAnswers(q)}
                          >
                            View Responses
                          </Button>
                        )}
                      </Box>
                    )}
                  </CardContent>
                </Card>
              );
            }

            const options = q.options || [];
            const pieData = options.map((o) => ({
              name: o.text,
              value: o.count,
            }));

            const allZero = pieData.every((item) => item.value === 0);
            const safePieData = allZero
              ? pieData.map((item) => ({ ...item, value: 1 }))
              : pieData;

            (o) => ({ name: o.text, value: o.count });

            return (
              <Card key={q.questionId} sx={{ my: 3 }}>
                <CardHeader title={`Q${index + 1}. ${q.text}`} />
                <CardContent>
                  {options.length === 0 ? (
                    <Typography>No responses yet.</Typography>
                  ) : (
                    <>
                      <Box
                        display="grid"
                        gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}
                        gap={1.5}
                      >
                        {options.map((opt) => (
                          <Box
                            key={opt.optionId}
                            p={1.5}
                            borderRadius={1}
                            bgcolor={theme.palette.grey[100]}
                            display="flex"
                            justifyContent="space-between"
                          >
                            <Typography>{opt.text}</Typography>
                            <Chip
                              label={opt.count}
                              size="small"
                              color="primary"
                            />
                          </Box>
                        ))}
                      </Box>

                      {showCharts && (
                        <Box mt={3} display="flex" justifyContent="center">
                          <PieChart width={400} height={250}>
                            <Pie
                              data={safePieData}
                              dataKey="value"
                              nameKey="name"
                              outerRadius={80}
                            >
                              {pieData.map((_, i) => (
                                <Cell
                                  key={i}
                                  fill={
                                    PieChartColors[i % PieChartColors.length]
                                  }
                                />
                              ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                          </PieChart>
                        </Box>
                      )}
                    </>
                  )}
                </CardContent>
              </Card>
            );
          })
        )}
      </Box>
    );
  };

  return (
    <Box p={3} sx={{ "& > div": { mb: 3 } }}>
      <Card sx={{ boxShadow: 5 }}>
        <CardContent>
          <Typography
            variant="h5"
            fontWeight="bold"
            display="flex"
            alignItems="center"
            gap={1}
            mb={2}
          >
            <PeopleAltOutlinedIcon color="primary" /> Total Users:{" "}
            {data.totalUsers}
          </Typography>
          <Divider sx={{ mb: 3 }} />

          <Box
            display="grid"
            gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}
            gap={3}
          >
            {renderStatusCard("STUDENT")} {renderStatusCard("ALUMNI")}
          </Box>

          {renderFormSummary()}
        </CardContent>
      </Card>

      <Dialog
        open={showModal}
        onClose={() => setShowModal(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="h6" fontWeight="bold">
              {modalTitle}
            </Typography>
            <IconButton onClick={() => setShowModal(false)}>x</IconButton>
          </Box>
        </DialogTitle>

        <DialogContent dividers sx={{ minHeight: 150 }}>
          {loadingTextAnswers ? (
            <Box display="flex" justifyContent="center" p={3}>
              <CircularProgress size={30} />
            </Box>
          ) : textAnswers.length > 0 ? (
            <Box display="flex" flexDirection="column" gap={1}>
              {textAnswers.map((ans, i) => (
                <Paper
                  key={i}
                  sx={{
                    p: 1.5,
                    border: 1,
                    borderColor: theme.palette.grey[300],
                  }}
                >
                  <Typography variant="body2">{ans}</Typography>
                </Paper>
              ))}
            </Box>
          ) : (
            <Typography>No responses available.</Typography>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default SurveyStatus;
