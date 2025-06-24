import { useAuth } from '@/context/AuthContext';
import { getinstitutedetails } from '@/lib/axiosApiServices';
import { setInstituteDetails } from '@/store/instituteSlice';
import routes from '@/utils/routes';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { useTheme } from '@mui/material/styles';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import EligibilityCriteria from './EligibiltyCriteriaDialog';
import Button from '@mui/material/Button';

export default function IrbaRegistrationModel() {
  const theme = useTheme();
  const dispatch = useDispatch();
  const instituteDetails = useSelector((state) => state.institute.instituteDetails);
  const { authenticated, userInfo, login } = useAuth();
  const router = useRouter();

  const getinstitutedData = async () => {
    getinstitutedetails(userInfo.username)
      .then((res) => {
        if (res) {
          dispatch(setInstituteDetails(res));
        }
      })
      .catch((err) => {})
      .finally(() => {});
  };

  useEffect(() => {
    if (authenticated) {
      getinstitutedData();
    }
  }, [authenticated]);

  if (!authenticated) {
    return (
      <Box sx={{ margin: '25%' }} display={'flex'} justifyContent={'center'} alignItems={'center'}>
        <Button
          onClick={() => {
            login();
          }}
          variant="contained"
          color="warning"
        >
          Please Click Here to Proceed
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          {authenticated && (
            <EligibilityCriteria
              isCollege={
                instituteDetails?.basicDetails?.institutionType.toLowerCase() === 'college'
              }
              onClose={() => {
                router.push(routes.HOME);
              }}
              onContinue={() => {
                if (instituteDetails?.basicDetails?.institutionType.toLowerCase() === 'college') {
                  router.push(routes.COLLEGE);
                }
                if (
                  instituteDetails?.basicDetails?.institutionType.toLowerCase() === 'university'
                ) {
                  router.push(routes.UNIVERSITY);
                }
              }}
            />
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
