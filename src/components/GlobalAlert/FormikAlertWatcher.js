'use client';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { enqueueAlert } from '@/store/alertSlice';

/**
 * Watches a `formik` instance for validation errors and dispatches alerts.
 * Also scrolls to the first errored field (if ref available).
 *
 * @param {{
 *   formik: import("formik").FormikProps<any>,
 *   refMap?: Record<string, React.RefObject>
 * }} props
 */
export default function FormikAlertWatcher({ formik, refMap = {} }) {
  const dispatch = useDispatch();
  const { errors, submitCount, isSubmitting } = formik;

  useEffect(() => {
    if (submitCount > 0 && Object.keys(errors).length > 0) {
      let scrolled = false;

      Object.entries(errors).forEach(([field, message], index) => {
        const ref = refMap[field];
        const hasRef = !!ref?.current;

        // Position alert near input (if ref is found)
        const position = hasRef
          ? {
              top: ref.current.getBoundingClientRect().top + window.scrollY - 50,
              left: ref.current.getBoundingClientRect().left + window.scrollX,
            }
          : undefined;

        // Scroll to the first error field only
        if (!scrolled && hasRef) {
          scrolled = true;
          ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
          ref.current.focus?.();
        }

        // Dispatch alert
        dispatch(
          enqueueAlert({
            id: `formik:${field}`,
            message: typeof message === 'string' ? message : 'Invalid input',
            severity: 'error',
            position,
          }),
        );
      });
    }
  }, [submitCount, errors, dispatch]);

  return null;
}

/* use like this 
If you have many fields, you can pass a full refMap:


const refMap = {
  email: emailRef,
  password: passwordRef,
  confirmPassword: confirmPasswordRef,
  // ...
};

<FormikAlertWatcher formik={formik} refMap={refMap} />


// single feild
  <FormikAlertWatcher formik={formik} refMap={{ email: emailRef }} />

*/
