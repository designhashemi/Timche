import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return <div className="container inner-page"><div className="empty surface">
    <h1>این صفحه پیدا نشد</h1><Button asChild variant="outline"><Link href="/">بازگشت به صفحهٔ اصلی</Link></Button>
  </div></div>;
}
