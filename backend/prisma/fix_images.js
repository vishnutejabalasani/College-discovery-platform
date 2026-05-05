"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const validImages = [
    "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80"
];
async function main() {
    const colleges = await prisma.college.findMany();
    for (let i = 0; i < colleges.length; i++) {
        await prisma.college.update({
            where: { id: colleges[i].id },
            data: { imageUrl: validImages[i % validImages.length] }
        });
    }
    console.log('Images fixed!');
}
main().finally(() => prisma.$disconnect());
//# sourceMappingURL=fix_images.js.map