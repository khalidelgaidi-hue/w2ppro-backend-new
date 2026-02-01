exports.getAll = (req, res) => {
  res.json({ message: 'Products endpoint is working', products: [] });
};

exports.getOne = (req, res) => {
  res.json({ message: 'Single product endpoint is working', id: req.params.id });
};

exports.create = (req, res) => {
  res.json({ message: 'Create product endpoint is working', body: req.body });
};

exports.update = (req, res) => {
  res.json({ message: 'Update product endpoint is working', id: req.params.id, body: req.body });
};

exports.remove = (req, res) => {
  res.json({ message: 'Delete product endpoint is working', id: req.params.id });
};
