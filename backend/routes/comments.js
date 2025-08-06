const express = require('express');
const router = express.Router();
const { 
  getComments, 
  addComment, 
  approveComment, 
  deleteComment, 
  getPendingComments 
} = require('../controllers/commentController');
const { adminAuth } = require('../middleware/auth');

// @route   GET /api/posts/:postId/comments
// @desc    Get comments for a post
// @access  Public
router.get('/posts/:postId', getComments);

// @route   POST /api/posts/:postId/comments
// @desc    Add comment to post
// @access  Public
router.post('/posts/:postId', addComment);

// @route   GET /api/comments/pending
// @desc    Get all pending comments (for admin)
// @access  Private (Admin)
router.get('/pending', adminAuth, getPendingComments);

// @route   PUT /api/comments/:id/approve
// @desc    Approve comment
// @access  Private (Admin)
router.put('/:id/approve', adminAuth, approveComment);

// @route   DELETE /api/comments/:id
// @desc    Delete comment
// @access  Private (Admin)
router.delete('/:id', adminAuth, deleteComment);

module.exports = router; 