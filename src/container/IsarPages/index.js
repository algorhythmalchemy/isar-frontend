import { useRouter } from "next/router";
import { useEffect, useState } from "react";

function IsarPages() {
  const [isarRoutes, setIsarRoutes] = useState("unversity");
  const router = useRouter();

  useEffect(() => {
    if (isarRoutes == "unversity") {
      router.push("/isar/university/executivesummary");
    }
  }, []);
  return <></>;
}

export default IsarPages;
