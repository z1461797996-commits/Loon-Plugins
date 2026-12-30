# Loon Plugins

适用于 iOS 版 Loon 的个人插件集合。按 App 选择需要的插件，单独安装，单独排查。

Personal Loon plugins for iOS. Choose one plugin at a time. **导入** opens Loon and **原始链接** provides the raw subscription URL. Review the rules and referenced scripts before enabling a plugin.

[安装与回退](#安装与回退) · [反馈问题](https://github.com/z1461797996-commits/Loon-Plugins/issues/new/choose) · [维护指南](CONTRIBUTING.md) · [变更记录](CHANGELOG.md)

## 插件目录

| 适用场景 | 查看配置 | 在 iPhone 上安装 |
| --- | --- | --- |
| 高德地图 · 精简 | [Amap_Lite_Remove_Ads.lpx](Amap_Lite_Remove_Ads.lpx) | [导入](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fz1461797996-commits%2FLoon-Plugins%2Fmain%2FAmap_Lite_Remove_Ads.lpx) · [原始链接](https://raw.githubusercontent.com/z1461797996-commits/Loon-Plugins/main/Amap_Lite_Remove_Ads.lpx) |
| ChatGPT · 分流 | [ChatGPTRoute.lpx](ChatGPTRoute.lpx) | [导入](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fz1461797996-commits%2FLoon-Plugins%2Fmain%2FChatGPTRoute.lpx) · [原始链接](https://raw.githubusercontent.com/z1461797996-commits/Loon-Plugins/main/ChatGPTRoute.lpx) |
| 京东 · 信息流去广告 | [JD_feed_ads_remove.lpx](JD_feed_ads_remove.lpx) | [导入](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fz1461797996-commits%2FLoon-Plugins%2Fmain%2FJD_feed_ads_remove.lpx) · [原始链接](https://raw.githubusercontent.com/z1461797996-commits/Loon-Plugins/main/JD_feed_ads_remove.lpx) |
| 大陆应用 · 规则 | [MainlandApps.lpx](MainlandApps.lpx) | [导入](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fz1461797996-commits%2FLoon-Plugins%2Fmain%2FMainlandApps.lpx) · [原始链接](https://raw.githubusercontent.com/z1461797996-commits/Loon-Plugins/main/MainlandApps.lpx) |
| 天虹 · 基础购物 | [Tianhong_Basic_Shopping.lpx](Tianhong_Basic_Shopping.lpx) | [导入](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fz1461797996-commits%2FLoon-Plugins%2Fmain%2FTianhong_Basic_Shopping.lpx) · [原始链接](https://raw.githubusercontent.com/z1461797996-commits/Loon-Plugins/main/Tianhong_Basic_Shopping.lpx) |
| TikTok · 分流 | [TikTokRoute.lpx](TikTokRoute.lpx) | [导入](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fz1461797996-commits%2FLoon-Plugins%2Fmain%2FTikTokRoute.lpx) · [原始链接](https://raw.githubusercontent.com/z1461797996-commits/Loon-Plugins/main/TikTokRoute.lpx) |
| 途虎 · 基础服务 | [Tuhu_Basic_Service.lpx](Tuhu_Basic_Service.lpx) | [导入](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fz1461797996-commits%2FLoon-Plugins%2Fmain%2FTuhu_Basic_Service.lpx) · [原始链接](https://raw.githubusercontent.com/z1461797996-commits/Loon-Plugins/main/Tuhu_Basic_Service.lpx) |
| 途虎 · 基础服务 v2 | [Tuhu_Basic_Service_v2.lpx](Tuhu_Basic_Service_v2.lpx) | [导入](https://www.nsloon.com/openloon/import?plugin=https%3A%2F%2Fraw.githubusercontent.com%2Fz1461797996-commits%2FLoon-Plugins%2Fmain%2FTuhu_Basic_Service_v2.lpx) · [原始链接](https://raw.githubusercontent.com/z1461797996-commits/Loon-Plugins/main/Tuhu_Basic_Service_v2.lpx) |

## 选哪个插件

- **高德地图**侧重地图、搜索和导航，还会拦截打车、AI 探索及部分生活推荐。需要打车时建议停用。
- **京东**只处理首页 `uniformRecommend9c` 商品列表，识别两种广告标记。其他页面仍可能出现广告。
- **天虹**精简开屏、营销弹窗和动态首页推荐，设计上保留「逛一逛」。可分别打开首页与「逛一逛」对比。
- **途虎**两个版本只开一个。v2 仅处理两类营销响应，原版还拦截开屏广告打开统计。排查时重点检查首页下拉刷新和商品翻页。
- **分流**插件放在已有去广告插件之后。国内应用规则使用 `DIRECT`，ChatGPT 和 TikTok 使用 `PROXY`。请先确认代理策略可用。

以上为配置及脚本的设计范围，尚未在当前 App 版本上实机验证。

### HTTPS 响应处理

天虹声明了 `dj.tianhong.cn`，途虎声明了 `gateway.tuhu.cn`。高德和京东的响应脚本分别匹配 `m5.amap.com` 和 `api.m.jd.com`，两个插件自身均未声明 MITM 域名。若现有配置无法解密相应 HTTPS 流量，响应脚本可能不生效。仅在信任脚本和证书时使用这些功能。

## 安装与回退

1. 备份当前配置。点文件名查看规则、脚本来源、匹配域名和策略名称，确认适合自己的配置。
2. 在 iPhone 的 Safari 中点「导入」，检查 Loon 弹出的信息后再确认。若没有跳转，长按「原始链接」复制地址，在 Loon 的插件管理中通过 URL 添加。不要把 GitHub 文件预览页或单独的 JS 当作插件地址。
3. 只启用刚添加的插件，重启目标 App。分流插件可在请求记录中核对命中策略，界面精简类插件要同时检查首页、搜索和详情页是否正常。
4. 如遇白屏、加载失败或误拦截，先停用该插件并重启 App。恢复正常后，保留最短复现步骤并提交反馈。仍有问题时恢复备份，检查其他规则。

订阅地址跟随 main 分支更新。涉及 HTTPS 解密时，请先核对作用域，不要为排错扩大到所有域名。公开反馈前移除账号、Cookie、令牌、订单号、定位及完整请求内容。

## Feedback

Please include your iOS, Loon and app versions, the plugin filename, steps to reproduce, and what changes when the plugin is disabled. Never attach raw traffic captures or credentials.

[插件导入格式说明](https://nsloon.app/docs/Scheme/) · [提交历史](https://github.com/z1461797996-commits/Loon-Plugins/commits/main/)
