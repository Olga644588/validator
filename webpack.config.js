const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: './src/validator.js',
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
  },
  devServer: {
    static: './dist',
    hot: true,
  },
  mode: 'development',
  plugins: [
    new HtmlWebpackPlugin({
      template: './index.html', 
      filename: 'index.html' 
    })
  ]
};
