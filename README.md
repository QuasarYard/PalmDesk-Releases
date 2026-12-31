<div align="center">
  <a href="https://quasaryard.github.io/PalmDesk-Releases/"><img src="assets/logo.svg" width="58" alt="PalmDesk"></a>
  <h1>PalmDesk · 掌上桌面</h1>
  <p>用安卓手机远程控制自己的 Windows 电脑</p>
  <h3><a href="https://quasaryard.github.io/PalmDesk-Releases/">打开官方下载页，查看图文教程 ↗</a></h3>
  <p>电脑和手机各安装一次。点击下方对应按钮即可下载。</p>
  <p>
    <a href="https://github.com/QuasarYard/PalmDesk-Releases/releases/download/v0.7.0/PalmDesk-0.7.0-Windows-x64-Setup.exe"><img width="295" src="assets/windows.svg" alt="下载 Windows 电脑版"></a>
    <a href="https://github.com/QuasarYard/PalmDesk-Releases/releases/download/v0.7.0/PalmDesk-0.7.0-Android.apk"><img width="295" src="assets/android.svg" alt="下载安卓手机版"></a>
  </p>
  <p><strong>v0.7.0</strong>　·　<a href="https://github.com/QuasarYard/PalmDesk-Releases/releases/download/v0.7.0/PalmDesk-0.7.0-Windows-x64-Setup.exe">电脑直接下载 EXE</a>　·　<a href="https://github.com/QuasarYard/PalmDesk-Releases/releases/download/v0.7.0/PalmDesk-0.7.0-Android.apk">手机直接下载 APK</a></p>
  <img src="assets/phone.png" width="164" alt="手机扫码打开下载页">
  <p>用安卓相机扫码打开下载页，无需手动传安装包。</p>
</div>

## 第一次用，三步连接

1. **在电脑上**打开 PalmDesk，选「内置 Tailscale」，点「连接 Tailscale 并共享」，按提示登录。
2. **在手机上**启用内置 Tailscale，登录同一网络。点「扫码配对」，扫描电脑应用里的二维码。上面的网页二维码只用来下载。
3. **核对六位数**，两边一致后在电脑点「允许控制」。自己的手机可勾选「信任此手机」，下次保持电脑开启共享就能直接连接。

![安卓横屏操作示例，点右侧工具球可输入、切屏或切换触控方式](assets/remote.png)

## 出门前

- 保持电脑联网、开机并开启共享。先关掉手机 Wi-Fi，用移动数据实际连接一次。
- 两端使用 0.7.0 或更高版本，只需安装 PalmDesk。安卓首页和普通远控默认允许截屏。点悬浮球可开启「禁止截屏与录屏」。配对信息和整个 Windows 登录会话仍受保护。
- 使用 0.6.0 正式版可在首页点版本号检查更新。安卓需要系统确认安装，电脑支持差分更新。
- Windows 安装包暂未做 Authenticode 签名。可对照 [SHA-256 校验值](https://github.com/QuasarYard/PalmDesk-Releases/releases/latest/download/SHA256SUMS.txt)核实文件。预览版用户切换到安卓正式版需要重新配对一次。

### 锁屏或重启后登录

1. 电脑需支持 Windows 远程桌面主机并开启网络级身份验证（NLA）。家庭版可使用普通远控。
2. 在电脑「外出访问」点「启用内置登录」，确认管理员提示，授权 `palmdesk-login` 加入手机所在的 Tailscale 网络。[查看设置截图](assets/access.png)
3. 在电脑上开启共享，已信任的手机点一次「连接」完成同步。退出普通连接，点「Windows 登录」，使用 Windows 账户密码，不能使用 Hello PIN。

内置登录服务默认关闭。启用后随 Windows 启动，退出桌面程序不会停止服务。可在「外出访问」移除。已通过隔离环境测试，真实 Windows 锁屏和重启后的账户登录尚未实测。请先在电脑旁用移动数据试连，确保设备保持联网且不休眠。

[使用指南](https://quasaryard.github.io/PalmDesk-Releases/#guide) · [常见问题](https://quasaryard.github.io/PalmDesk-Releases/#faq) · [历史版本](https://github.com/QuasarYard/PalmDesk-Releases/releases)

此仓库仅提供下载网页、说明与公开发布文件。请勿在公开页面提交配对码、设备地址、密钥或登录信息。
