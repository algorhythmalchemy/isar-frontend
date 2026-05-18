import React, { useEffect, useState } from 'react';
import { Formik, Form } from 'formik';
import { Box, Button, CircularProgress, Typography, Alert } from '@mui/material';
import DynamicSection from './DynamicSection';
import axios from 'axios';

// Helper to recursively build initial values
const buildInitialValues = (sections) => {
  const initialValues = {};
  
  const processItem = (item) => {
    const key = item.itemCode || item.itemId;
    if (item.questionType === 'MULTI_SELECT' || item.questionType === 'CHECKBOX') {
      initialValues[key] = [];
    } else {
      initialValues[key] = '';
    }
    
    if (item.subItems && item.subItems.length > 0) {
      item.subItems.forEach(processItem);
    }
  };

  sections?.forEach(section => {
    section.items?.forEach(processItem);
  });
  
  return initialValues;
};

export const DynamicFormContainer = ({ variant = 'UNIVERSITY' }) => {
  const [template, setTemplate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTemplate = async () => {
      try {
        setLoading(true);
        // Assuming backend runs on 8080 locally during development
        const response = await axios.get(`http://localhost:8080/api/v1/questionnaires?variant=${variant}`);
        setTemplate(response.data);
      } catch (err) {
        console.error('Error fetching template:', err);
        setError('Failed to load questionnaire template. Ensure the backend is running and seeded.');
      } finally {
        setLoading(false);
      }
    };

    fetchTemplate();
  }, [variant]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (!template) {
    return <Alert severity="warning">No template available for {variant}</Alert>;
  }

  const initialValues = buildInitialValues(template.sections);

  const handleSubmit = (values, actions) => {
    console.log('Submitting payload:', values);
    // Here we would POST to the backend Response endpoint
    // e.g. axios.post('http://localhost:8080/api/v1/responses', { variant, answers: values })
    alert(JSON.stringify(values, null, 2));
    actions.setSubmitting(false);
  };

  return (
    <Box sx={{ maxWidth: 1200, margin: '0 auto', p: 3 }}>
      <Box mb={4}>
        <Typography variant="h4" gutterBottom>
          {template.title || `${variant} Accreditation Form`}
        </Typography>
        <Typography variant="subtitle1" color="textSecondary">
          {template.description}
        </Typography>
      </Box>

      <Formik
        initialValues={initialValues}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form>
            {template.sections?.map((section, index) => (
              <DynamicSection 
                key={index} 
                section={section} 
                defaultExpanded={index === 0} 
              />
            ))}
            
            <Box mt={4} display="flex" justifyContent="flex-end">
              <Button 
                type="submit" 
                variant="contained" 
                color="primary" 
                size="large"
                disabled={isSubmitting}
              >
                Submit Response
              </Button>
            </Box>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default DynamicFormContainer;
