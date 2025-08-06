const Post = require('../models/Post');

// @desc    Get all published posts
// @route   GET /api/posts
// @access  Public
const getPosts = async (req, res) => {
  try {
    const { tag, page = 1, limit = 10 } = req.query;
    
    let query = { published: true };
    
    // Filter by tag if provided
    if (tag) {
      query.tags = { $in: [tag] };
    }
    
    const posts = await Post.find(query)
      .populate('author', 'username')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Post.countDocuments(query);
    
    res.json({
      posts,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single post
// @route   GET /api/posts/:id
// @access  Public
const getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'username');
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create post
// @route   POST /api/posts
// @access  Private (Admin)
const createPost = async (req, res) => {
  try {
    const { title, content, tags, published, featured } = req.body;
    
    const post = await Post.create({
      title,
      content,
      tags: tags || [],
      published: published || false,
      featured: featured || false,
      author: req.user._id
    });
    
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update post
// @route   PUT /api/posts/:id
// @access  Private (Admin)
const updatePost = async (req, res) => {
  try {
    const { title, content, tags, published, featured } = req.body;
    
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    post.title = title || post.title;
    post.content = content || post.content;
    post.tags = tags || post.tags;
    post.published = published !== undefined ? published : post.published;
    post.featured = featured !== undefined ? featured : post.featured;
    
    const updatedPost = await post.save();
    
    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete post
// @route   DELETE /api/posts/:id
// @access  Private (Admin)
const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    await post.remove();
    
    res.json({ message: 'Post removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get all tags
// @route   GET /api/posts/tags
// @access  Public
const getTags = async (req, res) => {
  try {
    const tags = await Post.distinct('tags', { published: true });
    res.json(tags);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
  getTags
}; 