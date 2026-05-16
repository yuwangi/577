// postcss.config.js
module.exports = {
  plugins: [
    require('tailwindcss'),
    require('autoprefixer'),
    // Custom plugin to remove all CSS comments for WeChat compatibility
    {
      postcssPlugin: 'remove-comments',
      Once(root) {
        root.walkComments(comment => {
          comment.remove()
        })
      }
    }
  ],
}

module.exports.plugins.find(p => p.postcssPlugin === 'remove-comments').postcssPlugin = 'remove-comments'
