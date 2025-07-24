import ISARPayment from "@/container/IsarPages/ISARPayment/ISARPayment";
import Box from "@mui/material/Box";
import Head from "next/head";
import React from "react";

export default function PaymentISAR() {
  return (
    <Box>
      <Head>
        <title>ISAR Payment | NAAC</title>
        <meta name="description" content="NAAC ISAR Payment" />
        <meta property="og:title" content="ISAR Payment" />
        <meta property="og:description" content="NAAC ISAR Payment" />
      </Head>
      <ISARPayment />
    </Box>
  );
}
