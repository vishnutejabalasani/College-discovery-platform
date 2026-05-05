import { Router } from 'express';
import { getColleges, getCollegeById, getCompareColleges } from '../controllers/college.controller';

const router = Router();

router.get('/', getColleges);
router.get('/compare', getCompareColleges);
router.get('/:id', getCollegeById);

export default router;
