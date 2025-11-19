import SurveySummary from "@/container/Admin/Survey/SurveySummary";
import Box from "@mui/material/Box";
import Head from "next/head";

export default function SurveySummaryPage() {
  return (
    <Box>
      <Head>
        <title>Survey Summary | NAAC</title>
        <meta name="description" content="NAAC Manage User" />
        <meta property="og:title" content="Manage User" />
        <meta property="og:description" content="NAAC Manage User" />
      </Head>
      <SurveySummary />
    </Box>
  );
}
