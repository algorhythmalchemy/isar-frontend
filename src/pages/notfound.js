import Head from "next/head";
import NotFoundPgae from "../components/PageNotFoundPage";

export default function NotFound() {
  return (
    <div>
      <Head>
        <title>NAAC</title>
        <meta name="description" content="NAAC ISAR MODULE" />
        <meta property="og:title" content="ISAR MODULE" />
        <meta property="og:description" content="NAAC ISAR MODULE" />
      </Head>
      <NotFoundPgae />
    </div>
  );
}
