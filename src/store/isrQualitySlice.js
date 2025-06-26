// /redux/slices/formWizardSlice.js
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  currentStep: 0,
  values: {
    aField1: '',
    aField2: '',
    bField1: '',
    bField2: '',
    cField1: '',
    cField2: '',
  }
}

const formWizardSlice = createSlice({
  name: 'isarqualityform',
  initialState,
  reducers: {
    saveStep: (state, action) => {
      state.values = { ...state.values, ...action.payload }
    },
    setStep: (state, action) => {
      state.currentStep = action.payload
    },
  }
})

export const { saveStep, setStep } = formWizardSlice.actions
export default formWizardSlice.reducer
