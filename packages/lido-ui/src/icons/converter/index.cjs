const { transform } = require('@svgr/core')
const svgrSvgo = require('@svgr/plugin-svgo')
const svgrJsx = require('@svgr/plugin-jsx')
const svgrPrettier = require('@svgr/plugin-prettier')
const prettierConfig = require('../../../../../.prettierrc.cjs')
const indexTemplate = require('./template.index.cjs')

const fs = require('fs/promises')
const { extname, resolve } = require('path')

const SRC_DIR = resolve(__dirname, '../svg')
const DEST_FILE = resolve(__dirname, '../index.tsx')

// svgo 3 config reproducing the former svgo 1 output: preset-default minus the
// plugins svgo 1 did not run here (sortAttrs, removeViewBox, removeTitle,
// removeUnknownsAndDefaults), plus the ones it ran on top (convertStyleToAttrs,
// prefixIds, removeAttrs, removeStyleElement, removeScriptElement)
// ids are prefixed per icon: svgo 3 shortens them to `a`, `b`..., which would
// clash between icons on one page under a shared prefix
const svgoConfig = (prefix) => ({
  plugins: [
    {
      name: 'preset-default',
      params: {
        overrides: {
          removeViewBox: false,
          removeTitle: false,
          removeUnknownsAndDefaults: false,
          sortAttrs: false,
        },
      },
    },
    'convertStyleToAttrs',
    {
      name: 'prefixIds',
      params: { prefix },
    },
    {
      name: 'removeAttrs',
      params: {
        attrs: [
          '(class|style)',
          'svg:fill',
          'aria-labelledby',
          'aria-describedby',
          'xmlns:xlink',
          'xmlns',
          'data-name',
        ],
      },
    },
    'removeStyleElement',
    'removeScriptElement',
  ],
  multipass: true,
})

const upperFirst = (string) => {
  return string.charAt(0).toUpperCase() + string.slice(1)
}

const convertToPascalCase = (name) => {
  return name
    .match(/([a-z0-9]+)/gi)
    .map(upperFirst)
    .join('')
}

const readFolder = async (folder) => {
  const files = await fs.readdir(folder)
  const filtered = files.filter((file) => extname(file) === '.svg')

  return await Promise.all(
    filtered.map(async (file) => {
      const data = await fs.readFile(resolve(folder, file))

      return {
        code: data.toString(),
        name: file.replace('.svg', ''),
      }
    }),
  )
}

const convertFiles = async () => {
  const svgData = await readFolder(SRC_DIR)

  const componentsCode = await Promise.all(
    svgData.map(async ({ code, name }) => {
      const componentName = convertToPascalCase(name)

      return await transform(
        code,
        {
          icon: false,
          ref: true,
          svgo: true,
          typescript: true,
          prettier: true,
          prettierConfig,
          svgoConfig: svgoConfig(componentName),
          svgProps: {
            fill: 'currentColor',
          },
          plugins: [svgrSvgo, svgrJsx, svgrPrettier],
          template: require('./template.component.cjs'),
        },
        { componentName },
      )
    }),
  )

  const content = indexTemplate(componentsCode)
  await fs.writeFile(DEST_FILE, content)
}

convertFiles()
