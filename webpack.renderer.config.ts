import type { Configuration } from 'webpack';

import { rules } from './webpack.rules';
import { plugins } from './webpack.plugins';
import postcssNormalize from "postcss-normalize";
import autoprefixer from "autoprefixer";



rules.push({
  test: /\.css$/,
  use: [
      {
        loader: 'style-loader'
      },
    {
      loader: 'css-loader'
    },
    {
      loader: 'postcss-loader',
      options: {
        postcssOptions: {
          plugins: [
            postcssNormalize
          ]
        }
      }
    }
  ],
});
rules.push({
  test: /\.scss$/,
  use: [
    {
      loader: 'style-loader'
    },
    {
      loader: 'css-loader'
    },
    {
      loader: 'postcss-loader',
      options: {
        postcssOptions: {
          plugins: [
            postcssNormalize,
              autoprefixer
          ]
        }
      }
    },
    {
      loader: 'sass-loader',
      options: {
        sassOptions: {
          // Optional: Silence Sass deprecation warnings. See note below.
          silenceDeprecations: [
            'mixed-decls',
            'color-functions',
            'global-builtin',
            'import'
          ]
        }
      }
    }
  ],
});

export const rendererConfig: Configuration = {
  module: {
    rules,
  },
  plugins,
  resolve: {
    extensions: ['.js', '.ts', '.jsx', '.tsx', '.css'],
  },
};
