import type { Metadata } from "next";
import { ProgressDashboard } from "./ProgressDashboard";

export const metadata: Metadata = { title: "Progress & Library" };

export default function ProgressPage() {
  return <ProgressDashboard />;
}
