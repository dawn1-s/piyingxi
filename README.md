# 光影留声 · 北京皮影戏数字记忆

以《白蛇传·水漫金山寺》为线索的第一人称互动游戏。玩家从北京胡同中的戏班小院出发，读诗寻物、拼装影人、试光，最后在影窗前完成一折戏。

## 启动 v0.60

[在线启动游戏](https://dawn1-s.github.io/piyingxi/) · [直接进入小院](https://dawn1-s.github.io/piyingxi/game.html) · [单独观看试演](https://dawn1-s.github.io/piyingxi/jinshan.html)

推荐在电脑上使用 Chrome 或 Edge，配合键盘和鼠标游玩。首次进入需要加载场景、人物和音频资源，请稍候。

下载仓库 ZIP，完整解压后用桌面版 Edge 或 Chrome 打开 **launcher.html**，点击「启动游戏」。也可直接打开 **game.html**。无需安装依赖或联网，外部资料链接除外。进度由当前浏览器保存在本机，切换浏览器或路径后可能需要重新开始。

| 入口 | 内容 |
| --- | --- |
| launcher.html | 动态启动页和人物档案 |
| game.html | 第一人称探索 |
| jinshan.html | 独立试演与分段慢放，无需通关 |
| neighbors.html | 街坊的表情、服饰和动作 |
| portrait.html、apprentice.html | 师傅和学徒的模型预览 |

## 操作

WASD 行走，拖动鼠标环顾，F 互动。P 重读诗稿，M 查看地图，Tab 打开戏箱，G 切换引路微光，J 求助。演出时按提示轻按 F、A、D，或长按空格并在金圈合拢时松开。

## 项目说明

这份源码只包含 v0.60。启动页的版本菜单仅列出这一版。Windows 启动器源码在 start/Launcher.cs，使用浏览器即可直接游玩。

场景、剧情、角色与操演是教学改编，含 AI 辅助生成的插画、面部与织物纹理和合成音响。游戏内「选材手记」列出参考资料。此项目未收录真实的路氏完整演出或原声唱腔。

使用 Three.js 0.160.1，其 MIT 许可见 [THREE-LICENSE.txt](vendor/THREE-LICENSE.txt)。
