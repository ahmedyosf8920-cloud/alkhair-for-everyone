import { useState } from "react";
import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title, url }); } catch { /* cancelled */ }
      return;
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
  }
  return (
    <Button type="button" variant="outline" onClick={share} className="min-h-11 focus-visible:ring-4">
      <Share2 aria-hidden="true" />{copied ? "تم نسخ الرابط" : "مشاركة"}
    </Button>
  );
}
