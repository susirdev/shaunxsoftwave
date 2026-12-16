# 数据来源与更新

App 不联网查询。航班、列车、机场三份数据都随 App 安装，查找和揭晓都在本机完成，没有自建后端。只有路线地图的底图由 Apple 地图加载；没有网络时，地图只显示路线和站点。每次发版前按下面的步骤刷新数据。

## 数据源

| 数据 | 来源 | 许可 | 可商用 | 署名要求 | 当前版本 |
| --- | --- | --- | --- | --- | --- |
| 航班号 → 常飞航线 | [VRS standing-data](https://github.com/vradarserver/standing-data) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | 可以 | 不要求，App 仍以小字注明 | 提交 `11e1d28504607c8780ab472c3324d775f218fe7e`，压缩包 SHA-256 `c3cdadde…62be7a` |
| 列车时刻表 | [中国铁路 GTFS](https://github.com/wensimehrp/chinese-railway-gtfs)，Jeremy Gao | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | 可以 | 必须：作者、许可链接、注明已修改 | `gtfs-20261214-231133`，`output_gtfs.zip` SHA-256 `f6be0b45…34cfa5`，覆盖 2026-11-26 至 2027-02-27 |
| 车站坐标 | 同一份 GTFS 的 `stops.txt`，原始来源 [OpenStreetMap](https://www.openstreetmap.org/copyright) | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) | 可以 | 必须：「© OpenStreetMap 贡献者」；车站表按 ODbL 提供，见下文 | 随列车时刻表 |
| 机场资料 | [OurAirports](https://ourairports.com/data/) | 公有领域 | 可以 | 不要求，App 仍以小字注明 | 沿用仓库中的 `airport_catalog.json` |

App 内的署名位置：

- 探索页的航班和列车结果下方，以小字显示三份数据的署名，点按进入「数据来源」页。
- 航班详情页底部和列车详情页的时刻表下方，各有一行署名。
- 列车地图紧下方都有车站坐标的署名：探索页在卡片下的小字里，列车详情页在地图下方。
- 设置 → 数据来源，显示版本、条数、覆盖范围、许可链接和适用范围。

**ODbL 的分享要求**：车站表（编码、名称、经纬度）从 OpenStreetMap 数据派生，App 公开使用它，所以要按 ODbL 提供这份表或它的生成方法。「数据来源」页写明了方法：只保留时刻表用到的车站，取编码、名称和 WGS-84 经纬度，四舍五入到 5 位小数，没有其他改动。原始文件可从上面的 GTFS 发布页下载。改动生成方法时，同步更新这段说明和 App 内的文字。

已移除的数据：此前的 `route_index.json` 来自全日空和新加坡航空的公开班表，README-v7.0 注明「未获得商业再分发许可」，所以不再随 App 发布。

## 能说明什么，不能说明什么

**航班**：VRS 记录的是每个航班号通常飞哪两个机场，由 Virtual Radar Server 用户根据 ACARS 记录和人工补录整理。

- 没有日期和时刻，不代表某天一定执飞。界面标为「常飞航线」。
- 呼号号码一般等于航班号，但少数航司会用不同的呼号。
- 个别航线可能已过时。航司停飞后，它的 IATA 代码可能被其他航司重新使用。

构建时做了这些处理：

- ICAO 航司和机场代码换成 IATA 代码，换不了的丢弃。
- 只保留纯数字、不超过 4 位的航班号。
- 只保留起止都是客运机场（大型、中型）的航线。
- 按名称和代码名单剔除货运航司。
- 多段航线保留经停站。

当前版本：

- 356,525 条航线，818 家航司。
- 1–9999 的航班号都有记录。
- 366 个月日号码全部命中。

**列车**：按北京时间判断某天有没有这趟车，这一点可以精确到天。

- 数据是社区整理的计划时刻，不含正晚点和余票，实际开行以 12306 为准。
- 构建时剔除了时序异常的 197 趟。
- 当前版本：11,997 趟列车，338/366 个月日号码有车。

全国本来就没有车次的 28 个号码：113、119、120、214、229、313、314、327、409、413、414、417、420、422、425、428、705、723、825、827、831、929、930、1031、1103、1119、1225、1231。

## 路线地图与坐标

揭晓后，航班和列车结果下方各有一张路线地图。地图先跟着飞机或列车从起点走到终点，途经的站点依次亮起，最后拉远显示整条路线。点按地图可跳过；开启「减弱动态效果」时直接显示整条路线。列车详情页顶部是同样的静态地图。

**坐标系**：数据里的坐标一律是 WGS-84，这是 GPS、GTFS 和 OurAirports 使用的坐标系。新加入其他国家和地区的数据时，直接写入 WGS-84 坐标即可，不需要转换。

Apple 地图在中国（含香港、澳门）使用高德的底图，它采用 GCJ-02 坐标系，相对 WGS-84 偏移 300–700 米。坐标只在交给地图之前转换一次（`MapDatum.display`）：落在中国范围内的点转换为 GCJ-02，其他地方原样使用，台湾不转换。数据库和已保存的行程不做任何转换。

- 在中国大陆的模拟器上核对过：北京南站转换前落在 600 米外的小区里，转换后落在站房上。香港西九龙站的底图同样来自高德，转换后落在站房附近。
- 把模拟器的区域改成美国，底图仍是高德。不过这只改了区域设置，设备仍在中国境内；设备在境外时 Apple 地图是否仍用高德底图，尚未验证。如果不是，境外看中国的点会偏几百米。
- 是否转换只看坐标位置。国境附近的判断较粗略，误差最多几百米。澳门未实地核对。

**车站表**：`rail.sqlite` 的 `station` 表以 GTFS 车站编码为主键，字段为编码、名称、纬度、经度。每趟车的 `stops` 记录站名、车站编码（`id`）、到达和出发时刻。

- 地图按车站编码查坐标，查不到再按站名查。旧版时刻表的 `stops` 没有编码，已保存的车票快照也没有，都按站名查，照常解码。
- 有两个编码的车站（共 25 个）两个编码坐标相同，构建时会检查。
- 起点或终点没有坐标时不显示地图；中间站没有坐标时跳过该站。

**元数据**：`metadata.info` 记录国家（`country`，目前为 CN）、时区（`timezone`，取自 GTFS 的 `agency.txt`，目前为 Asia/Shanghai）、坐标系（`datum`，WGS84）和坐标来源。加入其他国家的铁路时，按数据源各建一份数据库，并带上各自的时区和国家；App 目前只读这一份，也只按北京时间计算日期。

## 查不到时怎么说

| 情况 | 探索页显示 | 用户能做什么 |
| --- | --- | --- |
| 全国没有这个号码的列车 | 全国时刻表里没有 N 次 | 看看邻近车次（结果标「邻近车次」，说明不是原号），或按车次查找 |
| 有这个车次，但选的那天不开 | 12月14日 没有 N 次开行 · 下一趟在 12月15日 | 一键改到那天并重新揭晓 |
| 选的日子超出时刻表范围 | 时刻表只排到 2月27日 · 更新 App 后能查更晚的日子 | 一键改到范围内最近有车的一天 |
| 某个号码没有航班 | 没有航司用 N 这个航班号（当前数据不会出现） | 看看邻近号码，结果注明不是原号 |
| 数据库读取失败 | 时刻表或航线数据读取失败，请重新安装 | 重试 |

## 更新步骤

每次发版前在项目根目录执行。脚本先校验压缩包的 SHA-256，任何检查失败都保留旧文件。

```bash
gh api repos/vradarserver/standing-data/commits/main --jq .sha
gh api repos/vradarserver/standing-data/tarball/<commit> > ~/Downloads/standing-data.tar.gz
shasum -a 256 ~/Downloads/standing-data.tar.gz
python3 tools/build_flights.py ~/Downloads/standing-data.tar.gz <commit> <sha256>

gh release list -R wensimehrp/chinese-railway-gtfs --limit 1
gh release download <tag> -R wensimehrp/chinese-railway-gtfs -p output_gtfs.zip -D ~/Downloads
shasum -a 256 ~/Downloads/output_gtfs.zip
python3 tools/build_rail.py ~/Downloads/output_gtfs.zip <sha256>

bash tools/check.sh
bash tools/check_rail.sh
bash tools/check_maps.sh
bash tools/check_tickets.sh
bash tools/check_dates.sh
```

更新后：

1. 把 `tools/build_flights.py` 和 `tools/build_rail.py` 中的默认 SHA-256 改为新值，同时更新本文的版本列。
2. `check_rail.sh` 依赖具体车次，例如 D218 哪天不开；换数据后按新数据核对这些断言。`check_maps.sh` 要求每个停站都有坐标，元数据里有坐标系和时区。
3. 列车时刻表一份大约覆盖 3 个月。超过覆盖范围后，App 会提示「时刻表只排到某天」，所以至少每季度发一次版。

## iOS 26 托管数据包（计划中）

所有查找都通过 `DataFiles.url(_:)` 打开数据库，目前它总是返回 App 内的文件。

下一步计划：

- 接入苹果托管的数据包（Apple-Hosted Background Assets）。
- iOS 26 及以上：下载到的数据比包内新、且通过同样的检查时，改用下载的文件。
- iOS 17–25：继续用包内数据。
