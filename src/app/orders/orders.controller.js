exports.getAll = (req, res) => {
  res.json({
    message: 'Orders endpoint is working',
    orders: []
  });
};

exports.getOne = (req, res) => {
  const { id } = req.params;
  res.json({
    message: 'Single order endpoint is working',
    id
  });
};

exports.create = (req, res) => {
  res.json({
    message: 'Create order endpoint is working',
    body: req.body
  });
};

exports.update = (req, res) => {
  const { id } = req.params;
  res.json({
    message: 'Update order endpoint is working',
    id,
    body: req.body
  });
};

exports.remove = (req, res) => {
  const { id } = req.params;
  res.json({
    message: 'Delete order endpoint is working',
    id
  });
};
