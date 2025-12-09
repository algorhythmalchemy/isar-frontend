import { Box, Typography, Button, Stack } from "@mui/material";
import { useRouter } from "next/router";
import routes from "@/utils/routes";

const UnauthorizedPage = () => {
  const router = useRouter();

  const handleGoBack = () => {
    router.push(routes?.HOME);
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        p: 3,
      }}
    >
      <Box
        component="img"
        src="/images/svg/404.svg"
        alt="Unauthorized"
        sx={{
          width: "80%",
          maxWidth: 600,
          mb: 4,
        }}
      />

      <Stack spacing={2} alignItems="center" sx={{ maxWidth: 500 }}>
        <Typography
          style={{
            color: "#162F6A",
            fontWeight: 700,
            fontSize: "24px",
            textAlign: "center",
          }}
        >
          You are not permitted to see this
        </Typography>

        <Typography
          style={{
            color: "#162F6A",
            fontSize: "18px",
            textAlign: "center",
          }}
        >
          The page you are trying to access has restricted access.
        </Typography>

        <Button variant="contained" onClick={handleGoBack}>
          Return Home
        </Button>
      </Stack>
    </Box>
  );
};

export default UnauthorizedPage;
