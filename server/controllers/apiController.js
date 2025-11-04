const axios = require('axios');
const Search = require('../models/Search');

const UNSPLASH_URL = 'https://api.unsplash.com/search/photos';

exports.searchImages = async (req, res) => {
  const { term } = req.body;
  const userId = req.user._id;

  if (!term) {
    return res.status(400).json({ message: 'Search term is required' });
  }

  try {
    await Search.create({
      user: userId,
      term: term,
    });

    const response = await axios.get(UNSPLASH_URL, {
      headers: {
        Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`,
      },
      params: {
        query: term,
        per_page: 20,
      },
    });

    res.status(200).json({
      success: true,
      message: `${response.data.results.length} results found for "${term}"`,
      results: response.data.results,
    });

  } catch (err) {
    console.error('API Controller Error:', err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getHistory = async (req, res) => {
  try {
    const history = await Search.find({ user: req.user._id })
      .sort({ timestamp: -1 })
      .limit(20);

    res.status(200).json({
      success: true,
      count: history.length,
      history: history,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getTopSearches = async (req, res) => {
  try {
    const topSearches = await Search.aggregate([
      {
        $group: {
          _id: '$term',
          count: { $sum: 1 },
        },
      },
      {
        $sort: { count: -1 },
      },
      {
        $limit: 5,
      },
      {
        $project: {
          _id: 0,
          term: '$_id',
          count: 1
        }
      }
    ]);

    res.status(200).json({
      success: true,
      topSearches: topSearches,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.deleteHistory = async (req, res) => {
  try {
    const id = req.params.id;
    const item = await Search.findById(id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'History item not found' });
    }

    // Ensure the item belongs to the requesting user
    if (item.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    // Use findByIdAndDelete to ensure deletion works across Mongoose versions
    await Search.findByIdAndDelete(id);

    res.status(200).json({ success: true, message: 'History item deleted' });
  } catch (err) {
    console.error('Delete history error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};