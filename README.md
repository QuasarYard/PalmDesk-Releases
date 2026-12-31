# PalmDesk · 掌上桌面

用手机查看和操作自己的 Windows 电脑。支持直接触控、双屏切换、文字输入和可信设备重连。

## 下载安装

请打开 [最新正式版](https://github.com/QuasarYard/PalmDesk-Releases/releases/latest)，在 Assets 中按设备选择一个安装包。

| 设备 | 下载文件 |
| --- | --- |
| Windows x64 | 文件名以 `Windows-x64-Setup.exe` 结尾 |
| Android 8 或更高版本，arm64 或 x86_64 | 文件名以 `Android.apk` 结尾 |

其余文件供客户端更新和校验使用。Windows 安装程序暂未使用受信任的 Authenticode 证书签名。请核对下载来源和 `SHA256SUMS.txt`，遇到来源或校验异常时停止安装。

## 开始连接

1. 在自己的电脑和手机上安装 PalmDesk，选择同一受信网络，首次在电脑旁扫码并核准手机。
2. 离开前先用移动网络实测一次。保持电脑联网、通电并开启共享，核查已授权设备。丢失手机后在电脑上撤销授权。
3. Android 已内置 Tailscale 和远程桌面客户端。当前版本在 Windows 登录前连接需要电脑的系统版 Tailscale、受支持且已启用远程桌面的 Windows 和可用的登录凭据。重启后首次登录还要确认系统 Tailscale 可无人值守运行。请勿把远程桌面端口直接开放到公网。

## 更新

从 0.6.0 开始可在首页查看新版本。Android 安装时保留系统确认，Windows 在结束共享后可安装。预览版用户需要手动安装一次正式版，Android 首次切换需重新配对。

此仓库仅用于发布安装包和更新文件。请勿在公开页面提交配对码、设备地址、屏幕画面、密钥或登录信息。
