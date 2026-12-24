(() => {
  const translations = {
    'zh-CN': {
      metaDescription: '2bulu Map Layers：为两步路网页版轨迹地图增加多种底图、等高线、坐标转换和天气入口。',
      pageTitle: '2bulu Map Layers · 轨迹地图的另一种视角',
      skipLink: '跳到主要内容',
      brandLabel: '2bulu Map Layers 首页',
      navLabel: '页面导航',
      navFeatures: '功能', navLayers: '图层', navInstall: '安装',
      switchToEnglish: 'Switch language to English', switchToChinese: '切换语言为中文',
      languageEnglish: 'English', languageChinese: '中文', downloadNav: '下载 v1.0 <span aria-hidden="true">↗</span>',
      downloadMirror: 'Gitee 镜像 <span aria-hidden="true">↗</span>', downloadMirrorAria: 'Gitee 国内镜像下载',
      eyebrow: '两步路网页版 / CHROME EXTENSION',
      heroTitle: '把轨迹地图，', heroTitleEm: '换成你需要的视角。',
      heroLede: '卫星影像、户外地图、等高线、坐标转换和天气入口，都放回同一张轨迹地图里。',
      downloadVersion: '下载 v1.0', viewInstall: '查看安装步骤', productInfo: '产品信息',
      factSite: '适用\u00a0 2bulu.com/track/*', factCoordinates: '坐标\u00a0 GCJ02 ↔ WGS84', factRuntime: '运行\u00a0 浏览器本地',
      screenshotAlt: '2bulu Map Layers 实际页面截图，显示轨迹、地图图层控件和坐标信息',
      summaryLabel: '功能摘要', signalRoute: '一条路线', signalJudgements: '四种判断', signalViews: '卫星 · 地形 · 等高线 · 坐标',
      featuresKicker: '功能', featuresTitle: '少一点切换，', featuresTitleEm: '多一点判断。',
      featuresIntro: '同一条轨迹，换一张底图就会暴露不同的信息。扩展把这些视角收进地图上方的控件。',
      featureMapsTitle: '多种底图', featureMapsText: '高德、天地图、ArcGIS、CyclOSM、Mapy 和谷歌图层随时切换。',
      featureContoursTitle: '等高线', featureContoursText: '在 WGS84 底图上开启 ArcGIS 矢量等高线，调整颜色和透明度。',
      featureCoordinatesTitle: '坐标卡片', featureCoordinatesText: '右键地图查看并复制 GCJ02 / WGS84 六位小数坐标。',
      featureWeatherTitle: '海拔与天气', featureWeatherText: '查询海拔，并把 WGS84 坐标交给 Windy 或 Meteoblue。',
      layersKicker: '图层', layersTitle: '坐标系不同，', layersTitleEm: '对齐方式也不同。',
      layersIntro: '扩展会在切换底图时处理坐标系，避免轨迹和底图悄悄错位。', layerListLabel: '图层和坐标系',
      tableLayer: '图层', tableCoordinates: '坐标系', tableUse: '用途', layerAmap: '高德矢量', useRoads: '道路 / 地名',
      layerTianditu: '天地图', useSatellite: '卫星底图', useImagery: '卫星影像', useOutdoor: '户外地形',
      layerGoogle: '谷歌地标 / 道路', useLabels: '卫星注记', layerContours: '等高线', useElevation: '判断爬升',
      installKicker: '安装', installTitle: '三步，', installTitleEm: '装进浏览器。',
      installIntro: '不需要账号，不需要修改两步路页面。下载 CRX，交给浏览器，然后打开轨迹。',
      stepDownloadTitle: '下载 v1.0', stepDownloadText: '下载', stepManageTitle: '打开扩展管理',
      stepManageText: '打开 chrome://extensions，开启开发者模式。', stepRefreshTitle: '刷新轨迹页',
      stepRefreshText: '拖入 CRX，打开或刷新', downloadChrome: '下载 Chrome 扩展',
      privacyKicker: '隐私',
      privacyText: '扩展本身不收集轨迹 ID、用户身份或浏览历史。地图瓦片由所选服务提供；海拔查询只向 Open-Meteo 发送 WGS84 坐标，Windy 和 Meteoblue 仅在你点击链接后接收坐标。',
      footerMeta: 'v1.0 · MIT License · © 2026'
    },
    en: {
      metaDescription: 'Add alternate basemaps, contour lines, coordinate conversion, and weather links to 2bulu track maps.',
      pageTitle: '2bulu Map Layers · A new perspective on your tracks',
      skipLink: 'Skip to main content',
      brandLabel: '2bulu Map Layers home', navLabel: 'Main navigation',
      navFeatures: 'Features', navLayers: 'Layers', navInstall: 'Install',
      switchToEnglish: 'Switch language to English', switchToChinese: 'Switch language to Chinese',
      languageEnglish: 'English', languageChinese: '中文', downloadNav: 'Download v1.0 <span aria-hidden="true">↗</span>',
      downloadMirror: 'Gitee mirror <span aria-hidden="true">↗</span>', downloadMirrorAria: 'Download from the Gitee mirror',
      eyebrow: '2BULU TRACKS / CHROME EXTENSION',
      heroTitle: 'See your tracks', heroTitleEm: 'from a different angle.',
      heroLede: 'Satellite imagery, outdoor maps, contours, coordinate conversion, and weather links—all on the same track map.',
      downloadVersion: 'Download v1.0', viewInstall: 'How to install', productInfo: 'Product details',
      factSite: 'FOR\u00a0 2bulu.com/track/*', factCoordinates: 'COORDINATES\u00a0 GCJ02 ↔ WGS84', factRuntime: 'RUNS\u00a0 LOCALLY IN YOUR BROWSER',
      screenshotAlt: 'Screenshot of 2bulu Map Layers showing a track, map layer controls, and coordinate details',
      summaryLabel: 'Feature summary', signalRoute: 'ONE ROUTE', signalJudgements: 'FOUR PERSPECTIVES', signalViews: 'SATELLITE · TERRAIN · CONTOURS · COORDINATES',
      featuresKicker: 'FEATURES', featuresTitle: 'Switch less,', featuresTitleEm: 'see more.',
      featuresIntro: 'A different basemap can reveal something new about the same track. The extension brings those perspectives into controls above the map.',
      featureMapsTitle: 'Alternate basemaps', featureMapsText: 'Switch between AMap, Tianditu, ArcGIS, CyclOSM, Mapy, and Google layers.',
      featureContoursTitle: 'Contour lines', featureContoursText: 'Enable ArcGIS vector contours on WGS84 basemaps, with adjustable color and opacity.',
      featureCoordinatesTitle: 'Coordinate card', featureCoordinatesText: 'Right-click the map to view and copy GCJ02 / WGS84 coordinates to six decimal places.',
      featureWeatherTitle: 'Elevation & weather', featureWeatherText: 'Look up elevation and open WGS84 coordinates in Windy or Meteoblue.',
      layersKicker: 'LAYERS', layersTitle: 'Different coordinate systems,', layersTitleEm: 'different alignment.',
      layersIntro: 'The extension handles coordinate systems when you switch basemaps, keeping tracks aligned with the map.',
      layerListLabel: 'Map layers and coordinate systems', tableLayer: 'LAYER', tableCoordinates: 'COORDINATES', tableUse: 'USE',
      layerAmap: 'AMap vector', useRoads: 'Roads / place names', layerTianditu: 'Tianditu', useSatellite: 'Satellite basemap',
      useImagery: 'Satellite imagery', useOutdoor: 'Outdoor terrain', layerGoogle: 'Google labels / roads',
      useLabels: 'Satellite labels', layerContours: 'Contours', useElevation: 'Assess elevation gain',
      installKicker: 'INSTALL', installTitle: 'Three steps,', installTitleEm: 'and you’re ready.',
      installIntro: 'No account needed and no changes to the 2bulu website. Download the CRX, install it in your browser, then open a track.',
      stepDownloadTitle: 'Download v1.0', stepDownloadText: 'Download', stepManageTitle: 'Open extension settings',
      stepManageText: 'Open chrome://extensions and turn on Developer mode.', stepRefreshTitle: 'Refresh a track page',
      stepRefreshText: 'Drop in the CRX, then open or refresh', downloadChrome: 'Download Chrome extension',
      privacyKicker: 'PRIVACY',
      privacyText: 'The extension itself does not collect track IDs, personal identities, or browsing history. Map tiles are served by the selected providers. Elevation lookup sends only WGS84 coordinates to Open-Meteo; Windy and Meteoblue receive coordinates only when you follow their links.',
      footerMeta: 'v1.0 · MIT License · © 2026'
    }
  };

  const params = new URLSearchParams(window.location.search);
  const requested = params.get('lang');
  let language = requested === 'en'
    ? 'en'
    : requested === 'zh' || requested === 'zh-CN'
      ? 'zh-CN'
      : 'zh-CN';
  if (!requested) {
    try {
      const saved = window.localStorage.getItem('2bulu-map-layers-language');
      if (saved === 'en' || saved === 'zh-CN') language = saved;
    } catch (_) {
      // Storage may be disabled; the page still works with the default language.
    }
  }

  const dictionary = translations[language];
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const value = dictionary[element.dataset.i18n];
    if (value !== undefined) element.innerHTML = value;
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
    element.setAttribute('aria-label', dictionary[element.dataset.i18nAriaLabel]);
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
    element.setAttribute('alt', dictionary[element.dataset.i18nAlt]);
  });
  document.querySelectorAll('meta[data-i18n="metaDescription"]').forEach((element) => {
    element.setAttribute('content', dictionary.metaDescription);
  });

  const languageSwitch = document.querySelector('.language-switch');
  const nextLanguage = language === 'en' ? 'zh-CN' : 'en';
  const switchParams = new URLSearchParams(window.location.search);
  switchParams.set('lang', nextLanguage === 'en' ? 'en' : 'zh');
  languageSwitch.href = `${window.location.pathname}?${switchParams.toString()}${window.location.hash}`;
  languageSwitch.lang = nextLanguage === 'en' ? 'en' : 'zh-CN';
  languageSwitch.textContent = dictionary[nextLanguage === 'en' ? 'languageEnglish' : 'languageChinese'];
  languageSwitch.setAttribute('aria-label', dictionary[nextLanguage === 'en' ? 'switchToEnglish' : 'switchToChinese']);

  try {
    window.localStorage.setItem('2bulu-map-layers-language', language);
  } catch (_) {
    // URL-based language selection remains available without localStorage.
  }
})();
