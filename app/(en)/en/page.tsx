import { HomePage, homeMetadata } from "@/components/home/HomePage";

export const metadata = homeMetadata("en");

export default function Page() {
  return <HomePage locale="en" />;
}
