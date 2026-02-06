const express = require('express');
const router = express.Router();

// GET all posts
router.get('/', (req, res) => {
  res.json({
    message: 'All posts retrieved successfully',
    data: [
      { id: 1, title: 'First Post', content: 'This is the first blog post' },
      { id: 2, title: 'Second Post', content: 'This is the second blog post' }
    ]
  });
});

module.exports = router;
