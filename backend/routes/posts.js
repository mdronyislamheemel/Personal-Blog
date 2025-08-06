const express = require('express');
const router = express.Router();
const { 
  getPosts, 
  getPost, 
  createPost, 
  updatePost, 
  deletePost, 
  getTags 
} = require('../controllers/postController');
const { auth, adminAuth } = require('../middleware/auth');

// @route   GET /api/posts
// @desc    Get all published posts
// @access  Public
router.get('/', getPosts);

// @route   GET /api/posts/tags
// @desc    Get all tags
// @access  Public
router.get('/tags', getTags);

// @route   GET /api/posts/:id
// @desc    Get single post
// @access  Public
router.get('/:id', getPost);

// @route   POST /api/posts
// @desc    Create post
// @access  Private (Admin)
router.post('/', adminAuth, createPost);

// @route   PUT /api/posts/:id
// @desc    Update post
// @access  Private (Admin)
router.put('/:id', adminAuth, updatePost);

// @route   DELETE /api/posts/:id
// @desc    Delete post
// @access  Private (Admin)
router.delete('/:id', adminAuth, deletePost);

module.exports = router; 