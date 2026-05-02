const express = require("express");
const shortid = require("shortid");
const Url = require("../models/Url");

const router = express.Router();

router.post("/shortUrl", async (req, res) => {
  try {
    const { longUrl } = req.body;

    const shortId = shortid.generate();

    const newUrl = new Url({
      shortId,
      longUrl
    });

    await newUrl.save();

    res.json({
      shortUrl: `http://localhost:5000/${shortId}`
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:shortId", async (req, res) => {
  try {
    const url = await Url.findOne({ shortId: req.params.shortId });

    if (!url) return res.status(404).send("URL not found");

    // increment count
    url.accessCount++;
    await url.save();

    res.redirect(url.longUrl);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.patch("/:shortId", async (req, res) => {
  try {
    const updated = await Url.findOneAndUpdate(
      { shortId: req.params.shortId },
      req.body,
      { new: true }
    );

    res.json(updated);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;
