import React, { useEffect, useState } from 'react';
import { Typography } from '@mui/material';

const OtpCountdownTimer = ({
  isActive,
  duration = 1 * 60,
  onExpire,
  onClose,
  resendEnabled,
  setResendEnabled,
}) => {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (isActive) {
      setTimeLeft(duration); // Reset timeLeft when isActive becomes true
      setResendEnabled(false);
    }
  }, [isActive, duration, setResendEnabled]);

  useEffect(() => {
    let timer;

    if (isActive && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          const updated = prev - 1;
          if (updated <= 0) {
            setResendEnabled(true); // Enable resend when timer expires
            onExpire?.();
          }
          return updated;
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isActive, timeLeft, onExpire, setResendEnabled]);

  const formatTime = (seconds) => {
    const min = String(Math.floor(seconds / 60)).padStart(2, '0');
    const sec = String(seconds % 60).padStart(2, '0');
    return `${min}:${sec}`;
  };

  if (!isActive) return null;

  return (
    <Typography variant="h6" align="center" color="info.main" mb={1}>
      <strong>{formatTime(timeLeft)}</strong>
    </Typography>
  );
};

export default OtpCountdownTimer;
