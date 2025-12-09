const path = require('path');

module.exports = {
  mode: 'production',
  entry: './src/index.js',
  output: {
    filename: 'dsrt-engine.min.js',
    path: path.resolve(__dirname, 'dist'),
    library: 'DSRT',
    libraryTarget: 'umd',
    globalObject: 'this'
  },
  optimization: {
    minimize: true
  }
};
