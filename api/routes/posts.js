const router = require('express').Router();
const Post = require('../models/Post');
const User = require('../models/User');

router.post('/', createPost);

router.route('/:id').get(getPost).put(updatePost).delete(deletePost);

router.put('/:id/like', likePost);
router.get('/timeline/:userId', getTimelinePost);

async function createPost(req, res) {
  const newPost = new Post(req.body);
  try {
    const savedPost = await newPost.save();
    return res.status(201).json(savedPost);
  } catch (err) {
    console.error('createPost(500): Could not save Post:', err.message);
    return res.status(500).json({ error: err.message });
  }
}

async function getPost(req, res) {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json('Post not found');
    }
    return res.status(200).json(post);
  } catch (err) {
    console.error('getPost(500): retrieve unsuccessful:', err.message);
    return res.status(500).json({ error: err.message });
  }
}

async function getTimelinePost(req, res) {
  try {
    const currentUser = await User.findById(req.params.userId);
    if (!currentUser) {
      return res.status(404).json('User not found');
    }
    const userPosts = await Post.find({ userId: currentUser._id });
    const friendPosts = await Promise.all(
      currentUser.followings.map((friendId) => Post.find({ userId: friendId }))
    );

    return res.status(200).json(userPosts.concat(...friendPosts));
  } catch (err) {
    console.error('getTimelinePost(500): retrieve unsuccessful:', err.message);
    return res.status(500).json({ error: err.message });
  }
}

async function updatePost(req, res) {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json('Post not found');
    }
    if (!post.userId.equals(req.body.userId)) {
      return res.status(403).json('You cannot update this post');
    }
    await post.updateOne({ $set: req.body });

    return res.status(200).json('Post updated successfully!');
  } catch (err) {
    console.error('updatePost(500): post not updated:', err.message);
    return res.status(500).json({ error: err.message });
  }
}

async function deletePost(req, res) {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json('Post not found');
    }
    if (!post.userId.equals(req.body.userId)) {
      return res.status(403).json('You cannot delete this post');
    }
    await post.deleteOne();

    return res.status(200).json('Post deleted successfully!');
  } catch (err) {
    console.error('deletePost(500): delete unsuccessful:', err.message);
    return res.status(500).json({ error: err.message });
  }
}

async function likePost(req, res) {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json('Post not found');
    }

    if (post.likes.includes(req.body.userId)) {
      return res.status(200).json('You liked this post already');
    }

    await post.updateOne({ $addToSet: { likes: req.body.userId } });

    return res.status(200).json('Post liked!');
  } catch (err) {
    console.error('likePost(500): like unsuccessful:', err.message);
    return res.status(500).json({ error: err.message });
  }
}

module.exports = router;
