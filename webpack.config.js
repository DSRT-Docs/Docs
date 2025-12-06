// webpack.config.js
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default {
  entry: './src/index.ts',
  output: {
    filename: 'engine.js',
    path: path.resolve(__dirname, 'dist'),
    library: {
      name: 'GraphicsEngine',
      type: 'umd'
    },
    clean: true
  },
  resolve: {
    extensions: ['.ts', '.js']
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: 'ts-loader',
        exclude: /node_modules/
      }
    ]
  },
  devServer: {
    static: {
      directory: path.join(__dirname, 'examples')
    },
    compress: true,
    port: 8080,
    hot: true
  }
};
