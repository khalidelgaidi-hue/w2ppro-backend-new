const app = require('./app');
const config = require('./core/config');

app.listen(config.PORT, () => {
  console.log(`W2PPro backend running on port ${config.PORT}`);
});
