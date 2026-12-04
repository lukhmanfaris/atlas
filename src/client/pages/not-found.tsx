import { ArrowLeft } from "lucide-react";
import { isRouteErrorResponse, Link, useRouteError } from "react-router";

import { Button } from "@/client/components/ui/button";

// Shown inside the app layout when an address matches no page.
export function NotFoundPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
      <p className="text-sm text-muted-foreground">
        This address doesn&apos;t match any page in Atlas. Check the link, or go back to the start.
      </p>
      <Button variant="outline" nativeButton={false} render={<Link to="/" />}>
        <ArrowLeft className="size-4" />
        Back to home
      </Button>
    </div>
  );
}

// Replaces React Router's developer error screen if a page crashes.
export function RouteErrorPage() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <main className="mx-auto w-full max-w-5xl space-y-4 px-4 pt-10">
      <h1 className="text-2xl font-semibold tracking-tight">
        {notFound ? "Page not found" : "Something went wrong"}
      </h1>
      <p className="text-sm text-muted-foreground">
        {notFound
          ? "This address doesn't match any page in Atlas."
          : "Atlas hit an unexpected problem showing this page. Reload to try again; nothing you saved is lost."}
      </p>
      <Button variant="outline" nativeButton={false} render={<a href="/" />}>
        <ArrowLeft className="size-4" />
        Back to home
      </Button>
    </main>
  );
}
