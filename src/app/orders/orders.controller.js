exports.getAll = (req, res) => {
  res.json({ message: 'Orders endpoint is working', orders: [] });
};

exports.getOne = (req, res) => {
  res.json({ message: 'Single order endpoint is working', id: req.params.id });
};

exports.create = (req, res) => {
  res.json({ message: 'Create order endpoint is working', body: req.body });
};

exports.update = (req, res) => {
  res.json({ message: 'Update order endpoint is working', id: req.params.id, body: req.body });
};

exports.remove = (req, res) => {
  res.json({ message: 'Delete order endpoint is working', id: req.params.id });
};
