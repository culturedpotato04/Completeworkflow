import { aiTip } from "@/lib/ai";
import { json } from "@/lib/payloads";

export async function GET() {
  return json({
    ok: true,
    tip: aiTip(),
  });
}
