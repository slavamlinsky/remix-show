import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("users/:id", "routes/users/$id.tsx"),
  route("examiners", "routes/examiners.tsx"), // ← main examiners page
  route("examiners/:id", "routes/examiners/$id.tsx"),
] satisfies RouteConfig;
