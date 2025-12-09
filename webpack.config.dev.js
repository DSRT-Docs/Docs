const path = require('path');

module.exports = {
  mode: 'development',
  entry: './src/index.js',
  output: {
    filename: 'dsrt-engine.js',
    path: path.resolve(__dirname, 'dist'),
    library: 'DSRT',
    libraryTarget: 'umd',
    globalObject: 'this'
  },
  devServer: {
    static: './dist',
    port: 3000,
    open: true
  }
};
