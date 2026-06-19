const express = require('express');
const router = express.Router();
const { getUsers, registerUser, deleteUser, updateUserStatus, getStats } = require('../controllers/userController');
const { protect, admin } = require('../middleware/auth');

router.route('/')
  .get(protect, admin, getUsers)
  .post(protect, admin, registerUser);

router.route('/stats')
  .get(protect, admin, getStats);

router.route('/:id')
  .delete(protect, admin, deleteUser);

router.route('/:id/status')
  .put(protect, admin, updateUserStatus);

module.exports = router;
