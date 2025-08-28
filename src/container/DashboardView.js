"use client";
import React, { useEffect, useState } from "react";
import {
  Typography,
  Box,
  Grid,
  Paper,
  IconButton,
  LinearProgress,
  Button,
  Card,
  CardContent,
} from "@mui/material";
import {
  ChevronLeft,
  ChevronRight,
  Square as SquareIcon,
} from "@mui/icons-material";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { useSelector } from "react-redux";
import { getInstitutestatusByType } from "@/lib/axiosApiServices";
import { useAuth } from "@/context/AuthContext";
import {
  getClarificationStatusLabel,
  STATUS_CLARIFICATIONS,
} from "@/components/Clarification/clarificationConstants";
import { useTranslation } from "react-i18next";

const StatusCard = ({ title, status, date, progress }) => {
  const isPending = status === "Pending";
  const { t } = useTranslation();

  const getGradient = () => {
    if (isPending) {
      return "linear-gradient(135deg, #eee7e1ff 0%, #fdb063ff 100%)"; // yellow-orange
    }
    if (status === "InProgress") {
      return "linear-gradient(135deg, #e0e4ecff 0%, #6f9dffff 100%)"; // blue
    }
    if (status === "Submitted") {
      return "linear-gradient(135deg, #eaf1edff 0%, #9bf3c1ff 100%)"; // green
    }
    return "linear-gradient(135deg, #e0e8f0ff 0%, #7eb8ffff 100%)"; // fallback
  };

  return (
    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
      <Paper
        variant="outlined"
        sx={{
          p: 3,
          borderRadius: 3,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: getGradient(), // 🌈 Gradient background
          color: "white",
          boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
          transition: "transform 0.2s, box-shadow 0.2s",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
          },
        }}
      >
        <Typography sx={{ color: "#000" }} variant="body1" mb={2}>
          <strong>{title}</strong>
        </Typography>
        {isPending ? (
          <Box
            sx={{
              backgroundColor: "#FFF9E6",
              p: 1,
              borderRadius: 2,
            }}
          >
            <Typography variant="caption" color="text.secondary">
              {t("Extended profile")}
            </Typography>
            <Typography variant="body1" fontWeight="bold" color="#E69B00">
              {status}
            </Typography>
          </Box>
        ) : (
          <Box sx={{ color: "#000" }}>
            {t("Status")}:{" "}
            <Typography
              sx={{
                backgroundColor: "#E6F4EA",
                color: "#00692B",
                fontWeight: "bold",
                borderRadius: "20px",
                px: 2,
                py: 0.2,
                display: "inline-block",
                alignSelf: "flex-start",
                ml: 1,
              }}
            >
              {status}
            </Typography>
          </Box>
        )}
        <Box sx={{ flexGrow: 1 }} />
        {progress !== undefined && (
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 6,
              borderRadius: 5,
              my: 2,
              backgroundColor: "#E9ECEF",
              "& .MuiLinearProgress-bar": {
                backgroundColor: "#ff9800",
              },
            }}
          />
        )}
        {date && (
          <Typography
            variant="body2"
            color="text.secondary"
            fontWeight={600}
            mt={isPending ? 0 : 2}
          >
            {date}
          </Typography>
        )}
      </Paper>
    </Grid>
  );
};

// --- Main Dashboard Component ---
const DashboardView = () => {
  const { userInfo } = useAuth();
  const { t } = useTranslation();
  const InstId = userInfo?.instituteId;
  const [dashboardInstitutionDetails, setDashboardInstitutionDetails] =
    useState({});
  const cardData = [
    {
      title: t("IRBA"),
      status:
        dashboardInstitutionDetails?.status == STATUS_CLARIFICATIONS.CREATE ||
        dashboardInstitutionDetails?.status ==
          STATUS_CLARIFICATIONS.CREATE?.CLOSED
          ? "InProgress"
          : t(
              `${getClarificationStatusLabel(
                dashboardInstitutionDetails?.status
              )}`
            ),
    },
    { title: t("ISAR"), status: dashboardInstitutionDetails?.statusISAR },
    // { title: "Manage DVV", status: "Submitted", date: "09 June 2025" },
    // { title: "Manage Assessment", status: "Pending", progress: 40 },
    // { title: "Manage Appeal", status: "Submitted", date: "09 June 2025" },
    // { title: "Manage AQAR", status: "Submitted", date: "09 June 2025" },
  ];
  const institutionData = useSelector(
    (state) => state?.irbaClarification?.institutionData
  );

  const supportChartData = [
    { name: "Issues Open", value: 70 },
    { name: "Issues Closed", value: 30 },
  ];
  const CHART_COLORS = ["#1E40AF", "#60A5FA"];

  const getInstitutestatusType = async () => {
    try {
      const res = await getInstitutestatusByType(InstId);
      setDashboardInstitutionDetails(res);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (userInfo?.instRole === "hei" && InstId !== undefined) {
      getInstitutestatusType();
    }
  }, [InstId, userInfo?.instRole]);

  // useEffect(() => {
  //   if (InstId !== undefined) {
  //     getInstitutestatusType();
  //   }
  // }, [InstId]);

  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        backgroundColor: "#F9FAFB",
        minHeight: "100vh",
      }}
    >
      <Typography variant="h4" gutterBottom>
        <strong> {t("dashboard")}</strong>
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Box
            display="flex"
            alignItems="center"
            flexWrap="wrap"
            mb={2}
            gap={2}
          >
            <Typography
              variant="h6"
              fontWeight={500}
              // sx={{ whiteSpace: "nowrap" }}
            >
              {t("Accreditation_Status")} :
            </Typography>
            <Box sx={{ flexGrow: 1 }} />
            <Box sx={{ display: "flex" }}>
              <IconButton
                size="small"
                sx={{
                  backgroundColor: "#1e40afff",
                  color: "white",
                  mr: 1,
                  "&:hover": { backgroundColor: "#1D3A93" },
                }}
              >
                <ChevronLeft />
              </IconButton>
              <IconButton
                size="small"
                sx={{
                  backgroundColor: "#1E40AF",
                  color: "white",
                  "&:hover": { backgroundColor: "#1D3A93" },
                }}
              >
                <ChevronRight />
              </IconButton>
            </Box>
          </Box>
          {/* END OF CORRECTION */}

          <Grid container spacing={2}>
            {cardData.map((card, index) => (
              <StatusCard
                key={index}
                title={card.title}
                status={card.status}
                date={card.date}
                progress={card.progress}
              />
            ))}
          </Grid>
        </Grid>

        {/* Right Side: Details Panels */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Box display="flex" flexDirection="column" gap={3}>
            {/* Institution Details Card */}
            <Card
              variant="outlined"
              sx={{
                p: 2.5,
                borderRadius: 3,
                background:
                  "linear-gradient(135deg, #e0e8f0ff 0%, #7eb8ffff 100%)", // 🌈 soft blue-gray gradient
                border: "1px solid #E0E0E0",
                boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                },
              }}
              // sx={{ p: 2.5, borderRadius: 2, borderColor: "#E9ECEF" }}
            >
              <CardContent sx={{ p: 0 }}>
                <Typography variant="h4" align="center" gutterBottom>
                  <strong>{t("Institution_Details")}</strong>
                </Typography>

                <Box
                  sx={{
                    backgroundColor: "#E9ECEF",
                    p: 1.5,
                    borderRadius: 1,
                    textAlign: "center",
                    mb: 2.5,
                  }}
                >
                  <Typography
                    variant="body2"
                    fontWeight="500"
                    color="text.secondary"
                  >
                    <strong>{t("TRACKING_ID")}</strong> :{" "}
                    {dashboardInstitutionDetails?.instituteTrackingId}
                  </Typography>
                </Box>

                <Box display="flex" flexDirection="column" gap={2}>
                  {[
                    {
                      label: t("Institution_Type"),
                      value:
                        dashboardInstitutionDetails?.institutionType || "-",
                    },
                    {
                      label: t("Current_Cycle"),
                      value: "-",
                    },
                    {
                      label: t("Previous_Cycle"),
                      value: "-",
                    },
                    {
                      label: t("Previous_Grade"),
                      value: "-",
                    },
                  ].map((item) => (
                    <Box
                      key={item.label}
                      display="flex"
                      justifyContent="space-between"
                    >
                      <Typography variant="body2" color="text.secondary">
                        {item.label}
                      </Typography>
                      <Typography variant="body2" fontWeight="bold">
                        {item.value}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>

            {/* Support / Helpdesk Card */}
            {/* <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 2, borderColor: '#E9ECEF' }}>
              <Typography variant="h6" fontWeight="600" mb={2}>
                Support / Helpdesk
              </Typography>
              <Grid container spacing={2} alignItems="center">
                 <Grid item xs={6}>
                  <Box sx={{ width: '100%', height: 120 }}>
                    <ResponsiveContainer>
                      <PieChart>
                        <Pie
                          data={supportChartData}
                          cx="50%"
                          cy="50%"
                          innerRadius={40}
                          outerRadius={55}
                          fill="#8884d8"
                          paddingAngle={0}
                          dataKey="value"
                          stroke="none"
                        >
                          {supportChartData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={CHART_COLORS[index % CHART_COLORS.length]}
                            />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </Box>
                 </Grid>
                 <Grid item xs={6}>
                    <Box>
                      <Box display="flex" alignItems="center" mb={1}>
                        <SquareIcon sx={{ color: CHART_COLORS[0], fontSize: 16, mr: 1 }}/>
                        <Typography variant="body2">Issues Open</Typography>
                      </Box>
                      <Box display="flex" alignItems="center">
                         <SquareIcon sx={{ color: CHART_COLORS[1], fontSize: 16, mr: 1 }}/>
                        <Typography variant="body2">Issues Closed</Typography>
                      </Box>
                    </Box>
                 </Grid>
              </Grid>
              <Button
                variant="contained"
                fullWidth
                sx={{
                  mt: 2,
                  backgroundColor: "#FBBF24",
                  color: "#422006",
                  textTransform: "none",
                  fontWeight: "bold",
                  fontSize: '0.9rem',
                  py: 1.2,
                  boxShadow: 'none',
                  "&:hover": {
                    backgroundColor: "#F59E0B",
                    boxShadow: 'none',
                  },
                }}
              >
                Report Issue
              </Button>
            </Paper> */}
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardView;
