"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSavedComparisons = exports.saveComparison = exports.getSavedColleges = exports.unsaveCollege = exports.saveCollege = void 0;
const prisma_1 = __importDefault(require("../prisma"));
const saveCollege = async (req, res) => {
    try {
        const { collegeId } = req.body;
        const userId = req.user?.id;
        if (!userId)
            return res.status(401).json({ message: 'Unauthorized' });
        const saved = await prisma_1.default.savedCollege.create({
            data: { userId, collegeId }
        });
        res.status(201).json(saved);
    }
    catch (error) {
        res.status(500).json({ message: 'Error saving college', error });
    }
};
exports.saveCollege = saveCollege;
const unsaveCollege = async (req, res) => {
    try {
        const { collegeId } = req.params;
        const userId = req.user?.id;
        if (!userId)
            return res.status(401).json({ message: 'Unauthorized' });
        await prisma_1.default.savedCollege.deleteMany({
            where: { userId, collegeId: String(collegeId) }
        });
        res.json({ message: 'Unsaved successfully' });
    }
    catch (error) {
        res.status(500).json({ message: 'Error unsaving college', error });
    }
};
exports.unsaveCollege = unsaveCollege;
const getSavedColleges = async (req, res) => {
    try {
        const userId = req.user?.id;
        if (!userId)
            return res.status(401).json({ message: 'Unauthorized' });
        const saved = await prisma_1.default.savedCollege.findMany({
            where: { userId },
            include: { college: true }
        });
        res.json(saved.map(s => s.college));
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching saved colleges', error });
    }
};
exports.getSavedColleges = getSavedColleges;
const saveComparison = async (req, res) => {
    try {
        const { collegeIds } = req.body;
        const userId = req.user?.id;
        if (!userId)
            return res.status(401).json({ message: 'Unauthorized' });
        const comparison = await prisma_1.default.comparison.create({
            data: { userId, collegeIds }
        });
        res.status(201).json(comparison);
    }
    catch (error) {
        res.status(500).json({ message: 'Error saving comparison', error });
    }
};
exports.saveComparison = saveComparison;
const getSavedComparisons = async (req, res) => {
    try {
        const userId = req.user?.id;
        if (!userId)
            return res.status(401).json({ message: 'Unauthorized' });
        const comparisons = await prisma_1.default.comparison.findMany({
            where: { userId }
        });
        res.json(comparisons);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching comparisons', error });
    }
};
exports.getSavedComparisons = getSavedComparisons;
//# sourceMappingURL=user.controller.js.map