import { createFileRoute, Navigate } from "@tanstack/react-router";
export const Route = createFileRoute("/ent/")({ component: () => <Navigate to="/ent/overview" /> });
