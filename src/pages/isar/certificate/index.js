import { Box } from "@mui/material";
import Head from "next/head";
import IsarisCertificatePage from "../../../container/IsarPages/IsarisCertificate";

export default function Certificate() {
  return (
    <Box>
      <Head>
        <title>ISAR CERTIFICATE | NAAC</title>
        <meta name="description" content="NAAC ISAR CERTIFICATE" />
        <meta property="og:title" content="ISAR CERTIFICATE" />
        <meta property="og:description" content="NAAC ISAR CERTIFICATE" />
      </Head>
      <IsarisCertificatePage />
    </Box>
  );
}
