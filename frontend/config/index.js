import { defineConfig } from '@tarojs/cli'

const config = {
  projectName: 'chat-frontend',
  date: '2023-10-27',
  designWidth: 750,
  deviceRatio: {
    640: 2.34 / 2,
    750: 1,
    828: 1.81 / 2
  },
  sourceRoot: 'src',
  outputRoot: 'dist',
  plugins: [
     ['@tarojs/plugin-framework-react', { reactMode: 'concurrent' }] 
  ],
  defineConstants: {
  },
  copy: {
    patterns: [
    ],
    options: {
    }
  },
  framework: 'react',
  compiler: 'webpack5',
  cache: {
    enable: false // Disable cache to avoid potential issues in container
  },
  mini: {
    postcss: {
      pxtransform: {
        enable: true,
        config: {

        }
      },
      url: {
        enable: true,
        config: {
          limit: 1024 // set limit to 1kb
        }
      },
      cssModules: {
        enable: false, // default is false
        config: {
          namingPattern: 'module', // transform style class name
          generateScopedName: '[name]__[local]___[hash:base64:5]'
        }
      },
      // Add TailwindCSS configuration
      tailwindcss: {
        enable: true
      },
      autoprefixer: {
        enable: true
      }
    },

  },
  h5: {
    publicPath: '/',
    staticDirectory: 'static',
    postcss: {
      autoprefixer: {
        enable: true,
        config: {
        }
      },
      cssModules: {
        enable: false, // default is false
        config: {
          namingPattern: 'module', // transform style class name
          generateScopedName: '[name]__[local]___[hash:base64:5]'
        }
      },
      // Add TailwindCSS configuration for H5
      tailwindcss: {
        enable: true
      },
      autoprefixer: {
        enable: true
      }
    }
  }
}


module.exports = function (merge) {
  if (process.env.NODE_ENV === 'development') {
    return merge({}, config, require('./dev'))
  }
  return merge({}, config, require('./prod'))
}
