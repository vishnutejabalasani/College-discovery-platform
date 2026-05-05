import { Request, Response } from 'express';
import prisma from '../prisma';

export const getColleges = async (req: Request, res: Response) => {
  try {
    const { search, location, minFees, maxFees, page = '1', limit = '10' } = req.query;

    const skip = (Number(page) - 1) * Number(limit);
    const take = Number(limit);

    const where: any = {};

    if (search) {
      where.name = { contains: String(search), mode: 'insensitive' };
    }
    if (location) {
      where.location = { contains: String(location), mode: 'insensitive' };
    }
    if (minFees || maxFees) {
      where.fees = {};
      if (minFees) where.fees.gte = Number(minFees);
      if (maxFees) where.fees.lte = Number(maxFees);
    }

    const colleges = await prisma.college.findMany({
      where,
      skip,
      take,
      orderBy: { rating: 'desc' }
    });

    const total = await prisma.college.count({ where });

    res.json({
      colleges,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / take)
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching colleges', error });
  }
};

export const getCollegeById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const college = await prisma.college.findUnique({
      where: { id: String(id) },
      include: {
        reviews: true
      }
    });

    if (!college) {
      return res.status(404).json({ message: 'College not found' });
    }

    res.json(college);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching college', error });
  }
};

export const getCompareColleges = async (req: Request, res: Response) => {
  try {
    const { ids } = req.query; // expected as a comma-separated list
    if (!ids) {
      return res.status(400).json({ message: 'College IDs are required' });
    }

    const collegeIds = typeof ids === 'string' ? ids.split(',') : [];

    const colleges = await prisma.college.findMany({
      where: {
        id: { in: collegeIds }
      }
    });

    res.json(colleges);
  } catch (error) {
    res.status(500).json({ message: 'Error comparing colleges', error });
  }
};
