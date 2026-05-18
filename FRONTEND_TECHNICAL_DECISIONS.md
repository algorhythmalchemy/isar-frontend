# Frontend Architecture & Technical Decisions
**Project:** NAAC ISAR Dynamic Question Bank
**Tech Stack:** Next.js, React, Formik, Material UI

This document outlines the core technical decisions and rationale behind the frontend architecture that consumes the Dynamic Question Bank API.

## 1. Schema-Driven UI Rendering
**Decision:** The frontend is entirely ignorant of NAAC metrics. It renders the form strictly based on the JSON payload returned by `/api/v1/questionnaires`.
**Rationale:** 
- **Zero-Deployment Updates:** When backend administrators add new questions, reorder sections, or change a question from a `TEXT` field to a `FILE_UPLOAD`, the frontend automatically adapts. No frontend code changes or redeployments are required.

## 2. Formik for Complex State Management
**Decision:** Chosen Formik over raw React state or Redux to manage the dynamic form's state and validation.
**Rationale:**
- **Scalability:** The ISAR form contains 55+ complex metrics. Formik's `useField` hooks allow deeply nested dynamic components to bind directly to the global form state effortlessly.
- **Dynamic Initialization:** We programmatically traverse the backend's JSON schema on load to build the `initialValues` object, ensuring React controlled components don't throw warnings about undefined values.

## 3. Recursive Component Design
**Decision:** Built `DynamicQuestionItem.js` to recursively call itself when it encounters an item containing `subItems`.
**Rationale:**
- **Infinite Nesting Capability:** Some NAAC metrics are composite (e.g., Metric 1.4 has sub-metrics 1.4.1 and 1.4.2). A recursive component elegantly handles indefinitely nested hierarchical questions without requiring separate components for each depth level.

## 4. Enum-to-Component Switch Mapping
**Decision:** Used a strict `switch(item.questionType)` inside `DynamicQuestionItem.js` to map backend `FieldType` enums to specific Material UI components (e.g., `YES_NO` maps to `RadioGroup`, `MULTI_SELECT` maps to `CheckboxGroup`).
**Rationale:**
- **Consistency & Extensibility:** Ensures consistent UX across the application. If a new field type is introduced in the future (e.g., `DATE_PICKER`), developers only need to add one new `case` to the switch statement.

## 5. Material UI Accordion Grouping
**Decision:** Wrapped `DynamicSection.js` components in MUI `Accordion` elements, rendering the first one expanded by default.
**Rationale:**
- **Cognitive Load Reduction:** A 1000-mark form is overwhelming. Accordions break the form into logical, collapsible chunks (Attributes), improving the user experience and preventing "scroll fatigue."

## 6. Flat Response Payload Strategy
**Decision:** The Formik submission outputs a flat JSON object of `{ [itemCode]: value }`.
**Rationale:**
- **Simplified Backend Processing:** A flat key-value map is much easier for the backend's `EvaluationEngine` to iterate over, validate against the Item Bank, and evaluate formulas, rather than parsing a deeply nested JSON tree.
