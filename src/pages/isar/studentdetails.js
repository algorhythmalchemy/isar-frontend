import React from "react";
import { Box } from "@mui/material";
import Head from "next/head";
import { useAuth } from "@/context/AuthContext";
import IsarStudentDetailsPage from "@/container/IsarPages/IsarStudentDetailsPage";

function IsarStudentDetails() {
  const { instituteData } = useAuth();

  return (
    <Box>
      <Head>
        <title>
          {instituteData?.subCategory !== "-"
            ? instituteData?.subCategory
            : instituteData?.institutionType || `ISAR MODULE`}{" "}
          | {instituteData?.instituteDiscipline || `NAAC`}
        </title>
        <meta name="description" content="NAAC ISAR MODULE" />
        <meta property="og:title" content="ISAR MODULE" />
        <meta property="og:description" content="NAAC ISAR MODULE" />
      </Head>
      <IsarStudentDetailsPage />
    </Box>
  );
}

export default IsarStudentDetails;
