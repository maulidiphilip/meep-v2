type Role = "student" | "teacher" | "admin" | null;

export const canManage = (role: Role, userId: string, authorId: string | null) =>
  role === "admin" || (role === "teacher" && authorId === userId);

export const canDownload = (role: Role, userId: string, r: { status: string; authorId: string }) =>
  r.status === "published" || canManage(role, userId, r.authorId);
