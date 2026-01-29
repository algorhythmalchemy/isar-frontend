# Score Management Architecture Proposal

## Current Problem
- Single file with 5821+ lines for ONE variant (Affiliated General)
- Need to support 27+ variants (3 institution categories × 9+ college types)
- Each variant has similar structure with only minor differences (option names, counts, labels)
- Code duplication and maintenance nightmare if we create separate files

## Recommended Architecture: Configuration-Driven + Component Composition

### Structure Overview
```
src/container/ScoreManagement/
├── components/                    # Reusable UI components
│   ├── FormFieldTypes/
│   │   ├── PercentageField.js
│   │   ├── RatioField.js
│   │   ├── TableLikeField.js
│   │   ├── CheckboxGroupField.js
│   │   ├── TotalScoreField.js
│   │   └── OptionGroupField.js
│   ├── AttributeSection.js        # Wrapper for each attribute
│   ├── SectionAccordion.js       # Accordion wrapper
│   └── SubmitButton.js
├── configs/                       # Variant configurations
│   ├── affiliated/
│   │   ├── general.js
│   │   ├── health_science.js
│   │   └── ...
│   ├── university/
│   │   └── ...
│   └── autonomous/
│       └── ...
├── hooks/                         # Shared logic
│   ├── useFormState.js           # State management hook
│   ├── useFormValidation.js      # Validation logic
│   ├── useFormSubmission.js      # Submission logic
│   └── useScoreDistribution.js  # Score distribution utilities
├── utils/                         # Utility functions
│   ├── formHelpers.js
│   ├── apiHelpers.js
│   └── constants.js
├── ScoreManagementForm.js         # Main form component (thin wrapper)
└── index.js
```

## Benefits

### 1. **Configuration-Driven** (Single Source of Truth)
Each variant is defined as a configuration object:
```javascript
// configs/affiliated/general.js
export default {
  variantId: "affiliated_general",
  sections: [
    {
      id: 1,
      title: "1. Curriculum",
      questions: [
        {
          id: "1.1",
          type: "ratio",  // or "percentage", "table", "checkbox-group"
          label: "Academic Enrichment",
          fields: [
            { name: "totalMarks", label: "Total Score" },
            { name: "courses", label: "Number of Courses" }
          ]
        },
        {
          id: "1.2",
          type: "table",
          label: "Stakeholder Feedback",
          options: [
            { key: "a", label: "Students" },
            { key: "b", label: "Teachers" },
            // ...
          ],
          hasTotalScore: true
        }
      ]
    },
    // ... more sections
  ]
}
```

### 2. **Reusable Components** (DRY Principle)
```javascript
// components/FormFieldTypes/RatioField.js
const RatioField = ({ config, value, onChange, errors }) => {
  // Single implementation used by ALL variants
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, md: 6 }}>
        <TextField
          label={config.fields[0].label}
          value={value.totalMarks}
          onChange={(e) => onChange('totalMarks', e.target.value)}
          // ...
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <TextField
          label={config.fields[1].label}
          value={value.courses}
          onChange={(e) => onChange('courses', e.target.value)}
          // ...
        />
      </Grid>
    </Grid>
  );
};
```

### 3. **Custom Hook for State Management**
```javascript
// hooks/useFormState.js
const useFormState = (config) => {
  // Dynamically create state based on config
  const [formData, setFormData] = useState(() => 
    initializeFormData(config)
  );
  
  // Generic handlers that work for all variants
  const updateField = (questionId, fieldName, value) => {
    setFormData(prev => ({
      ...prev,
      [questionId]: { ...prev[questionId], [fieldName]: value }
    }));
  };
  
  return { formData, updateField };
};
```

### 4. **Main Form Component** (Thin & Clean)
```javascript
// ScoreManagementForm.js (now ~200 lines instead of 5821!)
const ScoreManagementForm = ({ institutionCategory, collegeTypeId }) => {
  const config = getVariantConfig(institutionCategory, collegeTypeId);
  const { formData, updateField } = useFormState(config);
  const { validateForm } = useFormValidation(config);
  const { submitForm } = useFormSubmission(config);
  
  return (
    <Container>
      {config.sections.map(section => (
        <AttributeSection
          key={section.id}
          section={section}
          formData={formData}
          updateField={updateField}
        />
      ))}
    </Container>
  );
};
```

## Migration Strategy

### Phase 1: Extract Components (Week 1)
1. Create reusable field components
2. Extract common patterns (table-like, checkbox groups, etc.)
3. Test with current variant

### Phase 2: Create Configuration System (Week 2)
1. Convert current form to configuration
2. Create config loader utility
3. Refactor main form to use config

### Phase 3: Extract Hooks (Week 3)
1. Create useFormState hook
2. Create useFormValidation hook
3. Create useFormSubmission hook

### Phase 4: Add New Variants (Ongoing)
1. Create new config file (copy & modify)
2. Add to config loader
3. Done! No code changes needed

## Example: Adding a New Variant

**Before (Current Approach):**
- Create new 5000+ line file
- Copy-paste code
- Modify hundreds of lines
- Risk of bugs

**After (Proposed Approach):**
```javascript
// configs/university/health_science.js
import generalConfig from '../affiliated/general';

export default {
  ...generalConfig,
  variantId: "university_health_science",
  sections: generalConfig.sections.map(section => ({
    ...section,
    questions: section.questions.map(q => {
      // Only override what's different
      if (q.id === "3.1") {
        return {
          ...q,
          options: [
            ...q.options,
            { key: "n", label: "Medical Equipment" } // Add one more option
          ]
        };
      }
      return q;
    })
  }))
};
```

## File Size Comparison

| Approach | Current | Proposed |
|----------|---------|----------|
| Main Form | 5821 lines | ~200 lines |
| Per Variant | 5821 lines | ~100-300 lines (config) |
| Components | 0 | ~50-100 lines each |
| Total (10 variants) | 58,210 lines | ~2,000 lines |

## Key Advantages

1. **Maintainability**: Change once, applies everywhere
2. **Scalability**: Add variants by creating config files
3. **Testability**: Test components and hooks independently
4. **Performance**: Smaller bundle size, better code splitting
5. **Developer Experience**: Clear separation of concerns
6. **Type Safety**: Can add TypeScript/PropTypes easily

## Next Steps

1. Review and approve architecture
2. Start with Phase 1 (component extraction)
3. Gradually migrate existing code
4. Add new variants using new system
