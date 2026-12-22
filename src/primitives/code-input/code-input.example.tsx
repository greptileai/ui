"use client";

import { CodeInput } from "@greptile/ui";
import { useState } from "react";

export function VerifyEmail({ onVerify }: { onVerify: (code: string) => void }) {
  const [code, setCode] = useState("");
  return <CodeInput name="code" value={code} onChange={setCode} onComplete={onVerify} />;
}
