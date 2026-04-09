import { PrismaClient } from "@prisma/client";

// 接続クライアントを作成
const prisma = global.prisma ?? new PrismaClient({ log: ["query"] });

// 開発モードのときglobalにキャッシュ
if (process.env.NODE_ENV !== "production") global.prisma = prisma;

export default prisma;
