import Box from "@mui/system/Box";
import Head from "next/head";
import ManageApprovedMentor from "../../../container/ManageMentor/AdminMentor/MangeApprovedMentor/ManageApprovedMentor";

const index = () => {
  return (
    <Box>
      <Head>
        <title>Manage Approved Mentor</title>
      </Head>
      <ManageApprovedMentor />
    </Box>
  );
};

export default index;
