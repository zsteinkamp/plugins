const categoryZipPath = (category: string) => {
  return `/zip/zs-m4l-${category.replaceAll(' ', '')}.zip`
}

type Asset = Record<string, string>

const isInstaller = (asset: Asset) => /\.(pkg|exe)$/.test(asset.name)

// What to offer on a plugin's page. VST3/AU plugins ship an installer per OS;
// everything else is a single file.
const releaseDownloads = (assets: Asset[] = []) => {
  const find = (ext: string) => assets.find((a) => a.name.endsWith(ext))
  const installers = [
    { label: 'Download for Mac', asset: find('.pkg') },
    { label: 'Download for Windows', asset: find('.exe') },
  ]
  const offered = installers.some((i) => i.asset)
    ? installers
    : [{ label: 'Download Latest', asset: assets[0] }]
  return offered.flatMap(({ label, asset }) =>
    asset ? [{ label, url: asset.browser_download_url }] : []
  )
}

// A release with installers also carries the bare plugins as .zips, for people
// who copy them by hand. Leave those out of the category bundle.
const bundleAssets = (assets: Asset[]) =>
  assets.some(isInstaller) ? assets.filter(isInstaller) : assets

export { bundleAssets, categoryZipPath, releaseDownloads }