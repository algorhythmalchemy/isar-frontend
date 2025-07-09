import * as React from "react";
import Backdrop from "@mui/material/Backdrop";
// import Button from '@mui/material/Button';
import LinearLoader from "./LinearLoader";
import Loader from "./Loader";

export default function NaaCLoader() {
  // const [open, setOpen] = React.useState(true);
  // const handleClose = () => {
  //   setOpen(false);
  // };
  // const handleToggle = () => {
  //   setOpen(!open);
  // };

  return (
    <div>
      {/* <Button onClick={handleToggle}>Show backdrop</Button> */}
      <LinearLoader />

      <Backdrop
        sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={true}
        // onClick={handleClose}
      >
        <Loader label={"feteching Data..."} />
      </Backdrop>
    </div>
  );
}
