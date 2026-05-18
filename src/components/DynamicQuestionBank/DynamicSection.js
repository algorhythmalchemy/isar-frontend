import React from 'react';
import { Accordion, AccordionSummary, AccordionDetails, Typography, Box } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import DynamicQuestionItem from './DynamicQuestionItem';

export const DynamicSection = ({ section, defaultExpanded = false }) => {
  return (
    <Accordion defaultExpanded={defaultExpanded} sx={{ mb: 2 }}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ backgroundColor: '#f5f5f5' }}>
        <Box display="flex" flexDirection="column">
          <Typography variant="h6" color="primary">
            {section.sectionName}
          </Typography>
          {section.sectionMaxMarks > 0 && (
             <Typography variant="caption" color="textSecondary">
               Total Marks: {section.sectionMaxMarks}
             </Typography>
          )}
        </Box>
      </AccordionSummary>
      <AccordionDetails sx={{ pt: 3 }}>
        {section.description && (
          <Typography variant="body2" color="textSecondary" gutterBottom sx={{ mb: 3 }}>
            {section.description}
          </Typography>
        )}
        
        {section.items?.map((item) => (
          <DynamicQuestionItem key={item.itemId} item={item} />
        ))}
      </AccordionDetails>
    </Accordion>
  );
};

export default DynamicSection;
