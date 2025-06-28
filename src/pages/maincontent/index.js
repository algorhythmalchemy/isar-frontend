"use client";
import React, { useState } from "react";
import {
  clarificationData,
  registrationSteps,
} from "@/container/Dashboard/data";
import MainContent from "@/container/Dashboard/MainContent";
import { Box } from "@mui/material";

const Index = () => {
  const [activeView, setActiveView] = useState("Form");
  return (
    <Box>
      <MainContent
        activeView={activeView}
        registrationSteps={registrationSteps}
        clarificationData={clarificationData}
      />
    </Box>
  );
};

export default Index;
