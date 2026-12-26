import { clerkMiddleware } from "@clerk/nextjs/server";

// Each private page and action checks the user itself.
export default clerkMiddleware();

export const config = { matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"] };
