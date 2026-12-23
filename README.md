# 光影留声 · 北京皮影戏数字记忆

以《白蛇传·水漫金山寺》为线索的第一人称互动游戏。玩家从北京胡同中的戏班小院出发，读诗寻物、拼装影人、试光，最后在影窗前完成一折戏。

## 启动网页版 · 师徒闲话

[在线启动游戏](https://dawn1-s.github.io/piyingxi/) · [直接进入小院](https://dawn1-s.github.io/piyingxi/game.html) · [单独观看试演](https://dawn1-s.github.io/piyingxi/jinshan.html)

推荐在电脑上使用 Chrome 或 Edge，配合键盘和鼠标游玩。进入时显示加载进度。若设备显卡负载较高，可使用[低负载模式](https://dawn1-s.github.io/piyingxi/game.html?lite=1)。首次按键或点击后启声，右上角可以设置音量。师徒对话可按 R 重听、按 F 推进。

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

网页版保留 v0.60 场景，整合新版配音、混音设置和平视谢幕。共 103 段 AI 合成语音，使用 Qwen3-TTS 预设声音。修改游戏脚本或启动逻辑后，运行 `node web/build.cjs` 重新生成运行脚本和加载页。语音按场景分组存放于 web 文件夹。Windows 启动器源码在 start/Launcher.cs，使用浏览器即可直接游玩。

场景、剧情、角色与操演是教学改编，含 AI 辅助生成的插画、面部与织物纹理和合成音响。游戏内「选材手记」列出参考资料。此项目未收录真实的路氏完整演出或原声唱腔。

使用 Three.js 0.160.1，其 MIT 许可见 [THREE-LICENSE.txt](vendor/THREE-LICENSE.txt)。
