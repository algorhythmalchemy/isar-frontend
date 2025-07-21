"use client";
import React from "react";
import { Box, Typography, Button, Container } from "@mui/material";
import { useRouter } from "next/router";
import routes from "@/utils/routes";

const UnauthorizedPage = () => {
  const router = useRouter();

  const handleGoBack = () => {
    router.push(`${routes?.HOME}`);
  };

  return (
    <Container maxWidth="sm">
      <Box
        textAlign="center"
        mt={10}
        p={4}
        border="1px solid #ccc"
        borderRadius={4}
        boxShadow={2}
      >
        <Typography variant="h4" color="error" gutterBottom>
          403 - Unauthorized
        </Typography>
        <Typography variant="body1" mb={4}>
          You do not have permission to access this page.
        </Typography>
        <Button variant="contained" color="primary" onClick={handleGoBack}>
          Go Back
        </Button>
      </Box>
    </Container>
  );
};

export default UnauthorizedPage;
