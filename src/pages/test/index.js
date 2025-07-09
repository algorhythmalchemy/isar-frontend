import React from "react";
import { Box, Typography } from "@mui/material";
import Head from "next/head";
import ExecutiveSummaryAC from "@/container/IsarPages/ISARAffiliateCollege/ExecutiveSummary/ExecutiveSummaryAC";
import ExtendedProfileAC from "@/container/IsarPages/ISARAffiliateCollege/ExtendedProfile/ExtendedProfileAC";
import ExecutiveSummaryATC from "@/container/IsarPages/ISARAutonomousCollege/ExecutiveSummary/ExecutiveSummaryATC";
import ExtendedProfileATC from "@/container/IsarPages/ISARAutonomousCollege/ExtendedProfile/ExtendedProfileATC";
import ExecutiveSummaryU from "@/container/IsarPages/ISARUniversity/ExecutiveSummary/ExecutiveSummaryU";
import ExtendedProfileU from "@/container/IsarPages/ISARUniversity/ExtendedProfile/ExtendedProfileU";

export default function Test() {
  return (
    <Box>
      <Head>
        <title>Test | NAAC</title>
        <meta name="description" content="NAAC Test" />
        <meta property="og:title" content="Test" />
        <meta property="og:description" content="NAAC Test" />
      </Head>
      <Typography>This is test Page</Typography>

      {/* ISAR - University */}
      <Typography variant="h1" fontWeight={"bold"} fontSize={"30px"}>
        ISAR - University
      </Typography>
      <ExtendedProfileU />
      <ExecutiveSummaryU />

      {/* ISAR - Affiliate College */}
      <Typography variant="h1" fontWeight={"bold"} fontSize={"30px"}>
        ISAR - Affiliate College
      </Typography>
      <ExtendedProfileAC />
      <ExecutiveSummaryAC />

      {/* ISAR - Autonomous College */}
      <Typography variant="h1" fontWeight={"bold"} fontSize={"30px"}>
        ISAR - Autonomous College
      </Typography>
      <ExtendedProfileATC />
      <ExecutiveSummaryATC />
    </Box>
  );
}
