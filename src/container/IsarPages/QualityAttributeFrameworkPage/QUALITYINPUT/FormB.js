// /components/Wizard/FormB.jsx
import { useField } from 'formik'
import { TextField } from '@mui/material'

export default function FormB() {
  const [f1, meta1] = useField('bField1')
  const [f2, meta2] = useField('bField2')
  return (
    <>
      <TextField
        label="B Field 1"
        {...f1}
        error={meta1.touched && Boolean(meta1.error)}
        helperText={meta1.touched && meta1.error}
        fullWidth
        margin="normal"
      />
      <TextField
        label="B Field 2"
        {...f2}
        error={meta2.touched && Boolean(meta2.error)}
        helperText={meta2.touched && meta2.error}
        fullWidth
        margin="normal"
      />
    </>
  )
}
