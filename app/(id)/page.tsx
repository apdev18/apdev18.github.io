import { HomePage, homeMetadata } from "@/components/home/HomePage";

export const metadata = homeMetadata("id");

export default function Page() {
  return <HomePage locale="id" />;
}
