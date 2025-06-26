// /components/Wizard/FormC.jsx
import { useField } from 'formik'
import { TextField } from '@mui/material'

export default function FormC() {
  const [f1, meta1] = useField('cField1')
  const [f2, meta2] = useField('cField2')
  return (
    <>
      <TextField
        label="C Field 1"
        {...f1}
        error={meta1.touched && Boolean(meta1.error)}
        helperText={meta1.touched && meta1.error}
        fullWidth
        margin="normal"
      />
      <TextField
        label="C Field 2"
        {...f2}
        error={meta2.touched && Boolean(meta2.error)}
        helperText={meta2.touched && meta2.error}
        fullWidth
        margin="normal"
      />
    </>
  )
}
