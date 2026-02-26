import React, { useEffect } from "react";
import { useTheme } from "@emotion/react";
import { Avatar, Card, CardContent, Typography, Box } from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import PendingIcon from "@mui/icons-material/Pending";
import { useDispatch, useSelector } from "react-redux";
import { ViewMentorDashboard } from "@/store/mentor/mentorThunks";
import { useAuth } from "@/context/AuthContext";

const MentorDashboard = ({ data, fixedHeight = false }) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const dispatch = useDispatch();
  const { viewInstituteMentorDashbaordData } = useSelector(
    (state) => state.mentor,
  );
  const { userInfo } = useAuth();
  const { family_name } = userInfo;
  useEffect(() => {
    dispatch(ViewMentorDashboard(family_name));
  }, [dispatch, family_name]);

  const cards = [
    {
      title: "Requested",
      value: viewInstituteMentorDashbaordData?.requested || 0,
      icon: <PendingIcon />,
      color: "#FFA726",
    },
    {
      title: "Accepted",
      value: viewInstituteMentorDashbaordData?.accepted || 0,
      icon: <CheckCircleIcon />,
      color: "#4CAF50",
    },
    {
      title: "Rejected",
      value: viewInstituteMentorDashbaordData?.rejected || 0,
      icon: <CancelIcon />,
      color: "#F44336",
    },
  ];

  return (
    <Box display="flex" gap={2} flexWrap="wrap">
      {cards?.map((item, index) => (
        <Card
          key={index}
          sx={{
            flex: "1 1 30%",
            height: fixedHeight ? (isSmallScreen ? 200 : 250) : "auto",
            borderRadius: 2,
            border: "2px solid #162F6A",
          }}
        >
          <CardContent
            sx={{
              p: isSmallScreen ? 1.5 : 2,
              textAlign: "center",
            }}
          >
            <Box mt={2}>
              <Avatar
                sx={{
                  bgcolor: "transparent",
                  color: item.color,
                  width: isSmallScreen ? 40 : 50,
                  height: isSmallScreen ? 40 : 50,
                  margin: "0 auto",
                  mb: 2,
                }}
              >
                {React.cloneElement(item.icon, {
                  fontSize: isSmallScreen ? "small" : "medium",
                })}
              </Avatar>

              <Typography
                variant={isSmallScreen ? "h5" : "h4"}
                fontWeight={700}
              >
                {item.value}
              </Typography>

              <Typography variant="h6" color="text.secondary" fontWeight={600}>
                {item.title}
              </Typography>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default MentorDashboard;
