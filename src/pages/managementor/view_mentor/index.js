import Box from "@mui/system/Box";
import Head from "next/head";
import ViewMentor from "../../../container/ManageMentor/AdminMentor/ViewMentor/ViewMentor";

const index = () => {
  return (
    <Box>
      <Head>
        <title>View Mentor</title>
      </Head>
      <ViewMentor />
    </Box>
  );
};

export default index;
