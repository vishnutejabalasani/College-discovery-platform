"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middlewares/auth");
const user_controller_1 = require("../controllers/user.controller");
const router = (0, express_1.Router)();
router.use(auth_1.authMiddleware);
router.get('/saved', user_controller_1.getSavedColleges);
router.post('/save', user_controller_1.saveCollege);
router.delete('/unsave/:collegeId', user_controller_1.unsaveCollege);
router.get('/comparisons', user_controller_1.getSavedComparisons);
router.post('/comparisons', user_controller_1.saveComparison);
exports.default = router;
//# sourceMappingURL=user.routes.js.map