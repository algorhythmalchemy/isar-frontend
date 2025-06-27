import React from 'react';
import { Box, Typography } from '@mui/material';
import CheckBoxIcon from '@mui/icons-material/CheckBox';

const mbglConditions = [
  'HEIs having valid accreditation.',
  'HEIs having extended validity.',
  'HEIs whose validity is expired but accredited under RAF with more than 2.75 CGPA.',
];

const MBGLConditionsNotice = () => {
  return (
    <Box>
      <Typography variant="subtitle1" mb={1}>
        Conditions for applying to MBGL:
      </Typography>
      {mbglConditions.map((item, index) => (
        <Box key={index} display="flex" alignItems="flex-start" mb={0.5}>
          <Typography variant="body1" fontWeight={500} mr={1}>
            {index + 1}.
          </Typography>
          <Typography variant="body1" fontWeight={500}>
            {item}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};

export default MBGLConditionsNotice;
