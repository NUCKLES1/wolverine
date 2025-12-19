import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("shop", "./routes/Shop.tsx"),
    route("collections", "./routes/Collections.tsx"),
    route("about", "./routes/About.tsx"),
    route("contact", "./routes/Contact.tsx"),



] satisfies RouteConfig;

