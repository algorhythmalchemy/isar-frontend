import Box from "@mui/system/Box";
import Head from "next/head";
import ViewRequestedInstitute from "../../../container/ManageMentor/ViewRequestedInstitute/ViewRequestedInstitute";

const index = () => {
  return (
    <Box>
      <Head>
        <title>View Requested Institute</title>
      </Head>
      <ViewRequestedInstitute />
    </Box>
  );
};

export default index;
