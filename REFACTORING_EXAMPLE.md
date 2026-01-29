# Practical Refactoring Example

## Example: Refactoring Attribute 1.1 (Ratio Field)

### Current Code (in ScoreManagementForm.js)
```javascript
// State (lines 45-46)
const [marks_1_1, setMarks_1_1] = useState("");
const [totalMarks_1_1, setTotalMarks_1_1] = useState("");

// Render (lines 1525-1570)
<Typography variant="h6">1.1 Academic Enrichment</Typography>
<Grid container spacing={2}>
  <Grid size={{ xs: 12, md: 6 }}>
    <TextField
      type="number"
      onWheel={handleWheel}
      label="Total Score"
      value={totalMarks_1_1}
      onChange={(e) => {
        setTotalMarks_1_1(e.target.value);
        if (fieldErrors.totalMarks_1_1) {
          setFieldErrors((prev) => ({
            ...prev,
            totalMarks_1_1: "",
          }));
        }
      }}
      // ... more props
    />
  </Grid>
  <Grid size={{ xs: 12, md: 6 }}>
    <TextField
      type="number"
      onWheel={handleWheel}
      label="Number of Courses"
      value={marks_1_1}
      onChange={(e) => {
        setMarks_1_1(e.target.value);
        // ... error handling
      }}
      // ... more props
    />
  </Grid>
</Grid>

// Submit handler (lines 663-730)
{
  questionId: "1.1",
  nonCreditCoursesCount: marks_1_1,
  totalMarks: totalMarks_1_1,
}
```

### Refactored Approach

#### Step 1: Create Reusable Component
```javascript
// components/FormFieldTypes/RatioField.js
import React from 'react';
import { Grid, TextField } from '@mui/material';

const RatioField = ({ 
  questionId,
  config, 
  value, 
  onChange, 
  errors,
  onWheel 
}) => {
  const { fields, label } = config;
  
  return (
    <>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
        {label}
      </Typography>
      <Grid container spacing={2}>
        {fields.map((field, index) => (
          <Grid key={field.name} size={{ xs: 12, md: 6 }}>
            <TextField
              type="number"
              onWheel={onWheel}
              label={field.label}
              value={value[field.name] || ""}
              onChange={(e) => onChange(questionId, field.name, e.target.value)}
              fullWidth
              variant="outlined"
              error={Boolean(errors?.[`${questionId}_${field.name}`])}
              helperText={errors?.[`${questionId}_${field.name}`]}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                },
              }}
            />
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default RatioField;
```

#### Step 2: Create Configuration
```javascript
// configs/affiliated/general.js
export default {
  variantId: "affiliated_general",
  sections: [
    {
      id: 1,
      title: "1. Curriculum",
      group: "A. Input Attribute",
      totalQuestions: 3,
      questions: [
        {
          id: "1.1",
          type: "ratio",
          label: "1.1 Academic Enrichment",
          description: "1.1.1 Number of non-credit (Value-added courses) during the last three years.",
          fields: [
            { name: "totalMarks", label: "Total Score" },
            { name: "courses", label: "Number of Courses" }
          ],
          submitField: "nonCreditCoursesCount" // maps to "courses" in API
        },
        // ... more questions
      ]
    },
    // ... more sections
  ]
};
```

#### Step 3: Create Form State Hook
```javascript
// hooks/useFormState.js
import { useState, useCallback } from 'react';

const initializeFormData = (config) => {
  const formData = {};
  config.sections.forEach(section => {
    section.questions.forEach(question => {
      formData[question.id] = {};
      if (question.fields) {
        question.fields.forEach(field => {
          formData[question.id][field.name] = "";
        });
      } else if (question.options) {
        question.options.forEach(option => {
          formData[question.id][option.key] = "";
        });
      }
    });
  });
  return formData;
};

export const useFormState = (config) => {
  const [formData, setFormData] = useState(() => initializeFormData(config));
  const [fieldErrors, setFieldErrors] = useState({});
  
  const updateField = useCallback((questionId, fieldName, value) => {
    setFormData(prev => ({
      ...prev,
      [questionId]: {
        ...prev[questionId],
        [fieldName]: value
      }
    }));
    
    // Clear error if exists
    const errorKey = `${questionId}_${fieldName}`;
    if (fieldErrors[errorKey]) {
      setFieldErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[errorKey];
        return newErrors;
      });
    }
  }, [fieldErrors]);
  
  return { formData, updateField, fieldErrors, setFieldErrors };
};
```

#### Step 4: Create Field Renderer
```javascript
// components/FormFieldRenderer.js
import RatioField from './FormFieldTypes/RatioField';
import PercentageField from './FormFieldTypes/PercentageField';
import TableLikeField from './FormFieldTypes/TableLikeField';
// ... other field types

const FormFieldRenderer = ({ question, formData, updateField, errors, onWheel }) => {
  const value = formData[question.id] || {};
  
  switch (question.type) {
    case 'ratio':
      return (
        <RatioField
          questionId={question.id}
          config={question}
          value={value}
          onChange={updateField}
          errors={errors}
          onWheel={onWheel}
        />
      );
    case 'percentage':
      return (
        <PercentageField
          questionId={question.id}
          config={question}
          value={value}
          onChange={updateField}
          errors={errors}
          onWheel={onWheel}
        />
      );
    case 'table':
      return (
        <TableLikeField
          questionId={question.id}
          config={question}
          value={value}
          onChange={updateField}
          errors={errors}
          onWheel={onWheel}
        />
      );
    // ... other types
    default:
      return null;
  }
};

export default FormFieldRenderer;
```

#### Step 5: Refactored Main Form
```javascript
// ScoreManagementForm.js (simplified!)
import { useState } from 'react';
import { Container, Box } from '@mui/material';
import { getVariantConfig } from './utils/configLoader';
import { useFormState } from './hooks/useFormState';
import { useFormSubmission } from './hooks/useFormSubmission';
import AttributeSection from './components/AttributeSection';
import { handleWheel } from './utils/formHelpers';

const ScoreManagementForm = ({ institutionCategory, collegeTypeId, collegeTypeName }) => {
  const config = getVariantConfig(institutionCategory, collegeTypeId);
  const { formData, updateField, fieldErrors } = useFormState(config);
  const { submitForm, sectionStatus } = useFormSubmission(config, formData);
  
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4">Attributes of Quality (AoQ)</Typography>
        <Typography variant="body2">{institutionCategory} - {collegeTypeName}</Typography>
      </Box>
      
      {config.sections.map(section => (
        <AttributeSection
          key={section.id}
          section={section}
          formData={formData}
          updateField={updateField}
          fieldErrors={fieldErrors}
          onWheel={handleWheel}
          onSubmit={() => submitForm(section.id)}
        />
      ))}
    </Container>
  );
};

export default ScoreManagementForm;
```

## Benefits Demonstrated

1. **Code Reduction**: 5821 lines → ~200 lines for main form
2. **Reusability**: RatioField used by all variants
3. **Maintainability**: Change RatioField once, affects all variants
4. **Scalability**: Add new variant = create config file
5. **Testability**: Test RatioField independently

## Adding New Variant (5 minutes!)

```javascript
// configs/university/health_science.js
import generalConfig from '../affiliated/general';

export default {
  ...generalConfig,
  variantId: "university_health_science",
  sections: generalConfig.sections.map(section => ({
    ...section,
    questions: section.questions.map(q => {
      if (q.id === "1.1") {
        return {
          ...q,
          fields: [
            ...q.fields,
            { name: "medicalCourses", label: "Medical Courses" }
          ]
        };
      }
      return q;
    })
  }))
};
```

Done! No code changes needed.
