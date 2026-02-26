import React, { useEffect } from "react";
import {
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
} from "@mui/material";
import { useAuth } from "../../../context/AuthContext";
import { useDispatch, useSelector } from "react-redux";
import { mentorViewInstituteListAccepted } from "../../../store/mentor/mentorThunks";

const ViewAcceptedInstitute = () => {
  const dispatch = useDispatch();
  const { userInfo } = useAuth();
  const { ViewInstituteListAccepted } = useSelector((state) => state.mentor);
  const { family_name } = userInfo;
  useEffect(() => {
    if (family_name) {
      dispatch(mentorViewInstituteListAccepted(family_name));
    }
  }, [dispatch, family_name]);

  return (
    <>
      <Typography variant="h5" gutterBottom>
        View Accepted Institute
      </Typography>
      {ViewInstituteListAccepted.length > 0 ? (
        <>
          {" "}
          <TableContainer component={Paper} elevation={3}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>
                    <b>Institute Type</b>
                  </TableCell>
                  <TableCell>
                    <b>Institute Name</b>
                  </TableCell>
                  <TableCell>
                    <b>Institute AisheId</b>
                  </TableCell>
                  <TableCell>
                    <b>Mobile No</b>
                  </TableCell>
                  <TableCell>
                    <b>Status</b>
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {ViewInstituteListAccepted?.map((inst) => (
                  <TableRow key={inst.id}>
                    <TableCell>{inst.basicDetails.institutionType}</TableCell>
                    <TableCell>{inst.basicDetails.nameOfInstitute}</TableCell>
                    <TableCell>{inst.basicDetails.mhrdAisheId}</TableCell>
                    <TableCell>{inst.basicDetails.mobileNo}</TableCell>
                    <TableCell>{inst.status}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      ) : (
        <>
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Typography>No Data Found for Approved </Typography>
          </Box>
        </>
      )}
    </>
  );
};

export default ViewAcceptedInstitute;
