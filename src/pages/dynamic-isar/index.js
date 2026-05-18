import React from 'react';
import Head from 'next/head';
import { Box } from '@mui/material';
import MainLayout from '@/components/MainLayout/MainLayout';
import DynamicFormContainer from '@/components/DynamicQuestionBank/DynamicFormContainer';

export default function DynamicIsarPage() {
  return (
    <MainLayout>
      <Head>
        <title>Dynamic ISAR - NAAC</title>
      </Head>
      <Box sx={{ py: 4 }}>
        <DynamicFormContainer variant="UNIVERSITY" />
      </Box>
    </MainLayout>
  );
}
