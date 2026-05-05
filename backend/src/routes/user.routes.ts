import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth';
import { saveCollege, unsaveCollege, getSavedColleges, saveComparison, getSavedComparisons } from '../controllers/user.controller';

const router = Router();

router.use(authMiddleware);

router.get('/saved', getSavedColleges);
router.post('/save', saveCollege);
router.delete('/unsave/:collegeId', unsaveCollege);

router.get('/comparisons', getSavedComparisons);
router.post('/comparisons', saveComparison);

export default router;
