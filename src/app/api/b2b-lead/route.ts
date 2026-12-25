/**
 * POST /api/b2b-lead — receives division-specific B2B RFQ, consolidated single-vendor bundle,
 * and TH Textile swatch card / VTGS-WORKX® capability dossier requests from GEO technical pages.
 */
import { createB2bLeadHandler } from "@/lib/b2b-lead/handler";
import { createLeadJsonlStore, leadLogPathFromEnv } from "@/lib/b2b-lead/store";

let handler: ((request: Request) => Promise<Response>) | undefined;

export async function POST(request: Request): Promise<Response> {
  handler ??= createB2bLeadHandler({
    store: createLeadJsonlStore(leadLogPathFromEnv()),
  });
  return handler(request);
}
