import React from "react";
import { Box } from "@mui/material";
import Head from "next/head";
import QualityAttributeFrameworkPage from "@/container/IsarPages/QualityAttributeFrameworkPage";

export default function QAF() {
  return (
    <Box>
      <Head>
        <title>Quality Attribute Framwork (QAF) | NAAC</title>
        <meta
          name="description"
          content="NAAC Quality Attribute Framwork (QAF)"
        />
        <meta property="og:title" content="Quality Attribute Framwork (QAF)" />
        <meta
          property="og:description"
          content="NAAC Quality Attribute Framwork (QAF)"
        />
      </Head>
      <QualityAttributeFrameworkPage />
    </Box>
  );
}
