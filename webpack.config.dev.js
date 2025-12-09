const path = require('path');
const { merge } = require('webpack-merge');
const common = require('./webpack.config.common.js');

module.exports = merge(common, {
  mode: 'development',
  devtool: 'eval-source-map',
  output: {
    filename: 'dsrt-engine.js',
    path: path.resolve(__dirname, 'dist'),
    library: 'DSRT',
    libraryTarget: 'umd',
    libraryExport: 'default',
    globalObject: 'this'
  },
  devServer: {
    static: {
      directory: path.join(__dirname, 'examples')
    },
    compress: true,
    port: 3000,
    hot: true,
    open: true,
    client: {
      overlay: {
        errors: true,
        warnings: false
      }
    },
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'X-Requested-With, content-type, Authorization'
    }
  },
  stats: {
    colors: true,
    modules: false,
    children: false,
    chunks: false,
    chunkModules: false
  }
});
