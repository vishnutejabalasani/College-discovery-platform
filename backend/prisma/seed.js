"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const process_1 = __importDefault(require("process"));
const prisma = new client_1.PrismaClient();
const colleges = [
    {
        name: "Indian Institute of Technology Bombay",
        location: "Mumbai, Maharashtra",
        fees: 250000,
        rating: 4.9,
        description: "Premier engineering institute in India with excellent placements.",
        imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
        courses: ["B.Tech Computer Science", "B.Tech Electrical", "M.Tech"],
        placements: 98.5
    },
    {
        name: "Delhi University",
        location: "New Delhi",
        fees: 15000,
        rating: 4.5,
        description: "One of the most reputed central universities in India.",
        imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
        courses: ["B.A. Economics", "B.Sc Physics", "B.Com Honors"],
        placements: 85.0
    },
    {
        name: "Birla Institute of Technology and Science",
        location: "Pilani, Rajasthan",
        fees: 450000,
        rating: 4.7,
        description: "Top private engineering college known for its alumni network.",
        imageUrl: "https://images.unsplash.com/photo-1592284379762-b13d2a704e6c?auto=format&fit=crop&w=800&q=80",
        courses: ["B.E. Computer Science", "B.E. Mechanical", "MBA"],
        placements: 95.0
    },
    {
        name: "National Institute of Technology Trichy",
        location: "Tiruchirappalli, Tamil Nadu",
        fees: 180000,
        rating: 4.6,
        description: "Top ranked NIT in India.",
        imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
        courses: ["B.Tech CSE", "B.Tech ECE", "M.Sc"],
        placements: 94.0
    },
    {
        name: "Vellore Institute of Technology",
        location: "Vellore, Tamil Nadu",
        fees: 300000,
        rating: 4.3,
        description: "Well known private institution with massive campus.",
        imageUrl: "https://images.unsplash.com/photo-1595113316349-9441216b2512?auto=format&fit=crop&w=800&q=80",
        courses: ["B.Tech", "M.Tech", "BCA"],
        placements: 90.0
    }
];
async function main() {
    console.log('Start seeding...');
    for (const c of colleges) {
        const college = await prisma.college.create({
            data: c
        });
        console.log(`Created college with id: ${college.id}`);
        // Add mock review
        await prisma.review.create({
            data: {
                rating: Math.floor(c.rating),
                comment: "Great college with excellent facilities.",
                collegeId: college.id
            }
        });
    }
    console.log('Seeding finished.');
}
main()
    .catch((e) => {
    console.error(e);
    process_1.default.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map