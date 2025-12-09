import Head from "next/head";
import { useAuth } from "@/context/AuthContext";
import UnauthorizedPage from "../components/UnauthorizedPage";

export default function Unauthorized() {
  const { instituteData } = useAuth();

  return (
    <div>
      <Head>
        <title>NAAC</title>
        <meta name="description" content="NAAC ISAR MODULE" />
        <meta property="og:title" content="ISAR MODULE" />
        <meta property="og:description" content="NAAC ISAR MODULE" />
      </Head>
      <UnauthorizedPage />
    </div>
  );
}
