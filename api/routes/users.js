const router = require('express').Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');

router.route('/:id').get(getUser).put(updateUser).delete(deleteUser);

router.put('/:id/follow', followUser);
router.put('/:id/unfollow', unfollowUser);

async function updateUser(req, res) {
  if (req.body.userId !== req.params.id) {
    return res.status(403).json('You can only update your own account');
  }

  const { isAdmin, ...updates } = req.body;

  if (updates.password) {
    try {
      const salt = await bcrypt.genSalt(10);
      updates.password = await bcrypt.hash(updates.password, salt);
    } catch (err) {
      console.error('updateUser(500): error hashing password:', err.message);
      return res.status(500).json({ error: err.message });
    }
  }

  try {
    const user = await User.findByIdAndUpdate(req.params.id, {
      $set: updates
    });
    if (!user) {
      return res.status(404).json('User not found');
    }
    return res.status(200).json('Account has been updated successfully');
  } catch (err) {
    console.error('updateUser(500): could not update user:', err.message);
    return res.status(500).json({ error: err.message });
  }
}

async function deleteUser(req, res) {
  if (req.body.userId !== req.params.id) {
    return res.status(403).json('You can only delete your own account');
  }

  try {
    const result = await User.deleteOne({ _id: req.params.id });
    if (result.deletedCount === 0) {
      return res.status(404).json('User not found');
    }
    return res.status(200).json('Account has been deleted successfully');
  } catch (err) {
    console.error('deleteUser(500): could not delete user:', err.message);
    return res.status(500).json({ error: err.message });
  }
}

async function getUser(req, res) {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json('User not found');
    }

    const { password, updatedAt, createdAt, ...other } = user._doc;
    return res.status(200).json(other);
  } catch (err) {
    console.error('getUser(500): could not find user:', err.message);
    return res.status(500).json({ error: err.message });
  }
}

async function followUser(req, res) {
  if (req.body.userId === req.params.id) {
    return res.status(403).json('You cannot follow yourself!');
  }

  try {
    const user = await User.findById(req.params.id);
    const currentUser = await User.findById(req.body.userId);
    if (!user || !currentUser) {
      return res.status(404).json('User not found');
    }

    if (user.followers.includes(req.body.userId)) {
      return res.status(409).json('Already following this user');
    }

    await user.updateOne({ $addToSet: { followers: req.body.userId } });
    await currentUser.updateOne({ $addToSet: { followings: req.params.id } });

    return res.status(200).json('You now follow this user');
  } catch (err) {
    console.error('followUser(500): could not follow user:', err.message);
    return res.status(500).json({ error: err.message });
  }
}

async function unfollowUser(req, res) {
  if (req.body.userId === req.params.id) {
    return res.status(403).json('You cannot unfollow yourself!');
  }

  try {
    const user = await User.findById(req.params.id);
    const currentUser = await User.findById(req.body.userId);
    if (!user || !currentUser) {
      return res.status(404).json('User not found');
    }

    if (!user.followers.includes(req.body.userId)) {
      return res.status(409).json('You do not follow this user');
    }

    await user.updateOne({ $pull: { followers: req.body.userId } });
    await currentUser.updateOne({ $pull: { followings: req.params.id } });

    return res.status(200).json('You now unfollow this user');
  } catch (err) {
    console.error('unfollowUser(500): could not unfollow user:', err.message);
    return res.status(500).json({ error: err.message });
  }
}

module.exports = router;
