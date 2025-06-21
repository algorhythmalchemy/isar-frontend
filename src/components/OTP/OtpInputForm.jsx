import React, { useRef, useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import OtpCountdownTimer from './OtpCountDownTimer';
import { sendOtp } from '@/lib/axiosApiServices';
import { useSnackbarContext } from '@/context/SnackBarContext';

const OtpInputForm = ({ length = 6, onSubmit, isActive, onExpire, onClose, value, makeTime }) => {
  const inputsRef = useRef([]);
  const [resendEnabled, setResendEnabled] = useState(false);
  const { showSnackbar } = useSnackbarContext();
  const [timerKey, setTimerKey] = useState(0);
  const formik = useFormik({
    initialValues: {
      otp: Array(length).fill(''),
    },
    validationSchema: Yup.object().shape({
      otp: Yup.array()
        .of(Yup.string().matches(/^\d$/, 'Only digits allowed'))
        .test(
          'complete',
          'All digits are required',
          (value) => value.filter((v) => v).length === length,
        ),
    }),
    onSubmit: (values) => {
      const fullOtp = values.otp.join('');
      onSubmit(fullOtp);
    },
  });

  const GetOtp = async () => {
    const payload = { sendTo: value };
    try {
      const res = await sendOtp(payload);
      if (res?.status === 'success') {
        showSnackbar(res.message, 'success');
        setResendEnabled(false);
        setTimerKey((prev) => prev + 1); // Increment timerKey to reset timer
        makeTime(); // Set isTimerActive to true in parent
        return res;
      } else {
        showSnackbar(res.message || 'Failed to send OTP.', 'error');
        return res;
      }
    } catch (error) {
      console.error('Submission Error:', error);
      showSnackbar('An error occurred while sending the OTP.', 'error');
      return null;
    }
  };

  const handleResend = async () => {
    await GetOtp();
  };

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...formik.values.otp];
    newOtp[index] = value;
    formik.setFieldValue('otp', newOtp);

    if (value && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !formik.values.otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleTick = (timeLeft) => {
    // Enable the button when 2 minutes (120 sec) have passed
    if (timeLeft <= 0) {
      setResendEnabled(true);
      onExpire();
    }
  };

  return (
    <form onSubmit={formik.handleSubmit}>
      <Box display="flex" gap={1} justifyContent="center" mb={2}>
        {formik.values.otp.map((digit, index) => (
          <TextField
            autoComplete="off"
            key={index}
            inputRef={(el) => (inputsRef.current[index] = el)}
            value={digit}
            onChange={(e) => handleChange(e.target.value, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            error={formik.touched.otp && Boolean(formik.errors.otp)}
            slotProps={{
              input: {
                maxLength: 1,
                style: {
                  textAlign: 'center',
                  fontSize: '1.5rem',
                  width: '3rem',
                  height: '2.5rem',
                  borderRadius: '10px',
                },
              },
            }}
            variant="outlined"
          />
        ))}
      </Box>
      {formik.errors.otp && formik.touched.otp && (
        <Box color="error.main" textAlign="center" mb={2}>
          {formik.errors.otp}
        </Box>
      )}
      <OtpCountdownTimer
        key={timerKey}
        isActive={isActive}
        onExpire={onExpire}
        onClose={onClose}
        setResendEnabled={setResendEnabled}
      />
      <Box display="flex" justifyContent="center">
        {resendEnabled ? (
          <Button
            type="button"
            variant="contained"
            color="secondary"
            // disabled={!resendEnabled}
            onClick={handleResend}
            sx={{ borderRadius: '10px' }}
          >
            Resend OTP
          </Button>
        ) : (
          <Button type="submit" variant="contained" color="primary" sx={{ borderRadius: '10px' }}>
            Submit OTP
          </Button>
        )}
      </Box>
    </form>
  );
};

export default OtpInputForm;
