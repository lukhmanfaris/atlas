import { z } from "zod";

// The page's Content-Security-Policy (public/_headers) blocks eval. Without
// this, Zod probes for eval when schemas are created and the browser logs a
// violation. Imported first in main.tsx so it runs before any schema module.
z.config({ jitless: true });
