exports.getAll = (req, res) => {
  res.json({ message: 'Files endpoint is working', files: [] });
};

exports.upload = (req, res) => {
  res.json({ message: 'Upload endpoint is working', body: req.body });
};
