// Metro の設定
//
// Expo SDK 59（Metro 0.88）では、静的書き出し（npm run build）のサーバー側の
// バンドルで tslib の ESM 入口（tslib/modules/index.js）が CommonJS の tslib.js を
// default import できず、firebase の読み込みで
// 「Cannot destructure property '__extends' of 'n.default'」と落ちる。
// tslib は純粋な ESM 版（tslib.es6.mjs）を同梱しているので、どの環境でもそちらを使う。
const { getDefaultConfig } = require('expo/metro-config')

const config = getDefaultConfig(__dirname)

const tslibEsm = require.resolve('tslib/tslib.es6.mjs')
const upstreamResolveRequest = config.resolver.resolveRequest

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'tslib') {
    return { type: 'sourceFile', filePath: tslibEsm }
  }
  if (upstreamResolveRequest) {
    return upstreamResolveRequest(context, moduleName, platform)
  }
  return context.resolveRequest(context, moduleName, platform)
}

module.exports = config
