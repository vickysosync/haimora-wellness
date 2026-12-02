import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Admin Area | HAIMORAREMEDIES" },
      { name: "description", content: "Demo administration area for the HAIMORAREMEDIES website." },
      { property: "og:title", content: "Admin Area | HAIMORAREMEDIES" },
      { property: "og:description", content: "Demo administration area for the HAIMORAREMEDIES website." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  beforeLoad: () => { throw redirect({ to: "/admin/dashboard" }); },
});
