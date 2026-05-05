import { Request, Response } from 'express';
import prisma from '../prisma';

interface AuthRequest extends Request {
  user?: { id: string };
}

export const saveCollege = async (req: AuthRequest, res: Response) => {
  try {
    const { collegeId } = req.body;
    const userId = req.user?.id;

    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    const saved = await prisma.savedCollege.create({
      data: { userId, collegeId }
    });

    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: 'Error saving college', error });
  }
};

export const unsaveCollege = async (req: AuthRequest, res: Response) => {
  try {
    const { collegeId } = req.params;
    const userId = req.user?.id;

    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    await prisma.savedCollege.deleteMany({
      where: { userId, collegeId: String(collegeId) }
    });

    res.json({ message: 'Unsaved successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error unsaving college', error });
  }
};

export const getSavedColleges = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    const saved = await prisma.savedCollege.findMany({
      where: { userId },
      include: { college: true }
    });

    res.json(saved.map(s => s.college));
  } catch (error) {
    res.status(500).json({ message: 'Error fetching saved colleges', error });
  }
};

export const saveComparison = async (req: AuthRequest, res: Response) => {
  try {
    const { collegeIds } = req.body;
    const userId = req.user?.id;

    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    const comparison = await prisma.comparison.create({
      data: { userId, collegeIds }
    });

    res.status(201).json(comparison);
  } catch (error) {
    res.status(500).json({ message: 'Error saving comparison', error });
  }
};

export const getSavedComparisons = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    const comparisons = await prisma.comparison.findMany({
      where: { userId }
    });

    res.json(comparisons);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching comparisons', error });
  }
};
