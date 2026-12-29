"use client";

import { useEffect, useState } from "react";

/**
 * Copyright year for a static export: the HTML carries the build year
 * (inlined by next.config, so server and client agree at hydration) and the
 * browser then moves it to the current year without needing a new deploy.
 */
export function CurrentYear(): React.ReactElement {
  const [year, setYear] = useState(process.env.NEXT_PUBLIC_BUILD_YEAR);
  useEffect(() => setYear(String(new Date().getFullYear())), []);
  return <>{year}</>;
}
