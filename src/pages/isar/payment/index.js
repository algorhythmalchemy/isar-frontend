import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARPaymentUI from "@/container/IsarPages/ISARPayment";

export default function PaymentISAR() {
  return (
    <Box>
      <Head>
        <title>ISAR Payment | NAAC</title>
        <meta name="description" content="ISAR Payment | NAAC" />
        <meta property="og:title" content="ISAR Payment | NAAC" />
        <meta property="og:description" content="ISAR Payment | NAAC" />
      </Head>
      <ISARPaymentUI />
    </Box>
  );
}
