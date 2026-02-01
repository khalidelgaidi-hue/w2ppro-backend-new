exports.getAll = (req, res) => {
  res.json({ message: 'Users endpoint is working', users: [] });
};

exports.getOne = (req, res) => {
  res.json({ message: 'Single user endpoint is working', id: req.params.id });
};

exports.create = (req, res) => {
  res.json({ message: 'Create user endpoint is working', body: req.body });
};

exports.update = (req, res) => {
  res.json({ message: 'Update user endpoint is working', id: req.params.id, body: req.body });
};

exports.remove = (req, res) => {
  res.json({ message: 'Delete user endpoint is working', id: req.params.id });
};
