<div align="center">
  <a href="https://quasaryard.github.io/PalmDesk-Releases/"><img src="assets/logo.svg" width="58" alt="PalmDesk"></a>
  <h1>PalmDesk · 掌上桌面</h1>
  <p>用安卓手机远程控制自己的 Windows 电脑</p>
  <h3><a href="https://quasaryard.github.io/PalmDesk-Releases/">打开官方下载页，查看图文教程 ↗</a></h3>
  <p>电脑和手机各安装一次。点击下方对应按钮即可下载。</p>
  <p>
    <a href="https://github.com/QuasarYard/PalmDesk-Releases/releases/download/v0.6.0/PalmDesk-0.6.0-Windows-x64-Setup.exe"><img width="295" src="assets/windows.svg" alt="下载 Windows 电脑版"></a>
    <a href="https://github.com/QuasarYard/PalmDesk-Releases/releases/download/v0.6.0/PalmDesk-0.6.0-Android.apk"><img width="295" src="assets/android.svg" alt="下载安卓手机版"></a>
  </p>
  <p><strong>v0.6.0</strong>　·　<a href="https://github.com/QuasarYard/PalmDesk-Releases/releases/download/v0.6.0/PalmDesk-0.6.0-Windows-x64-Setup.exe">电脑直接下载 EXE</a>　·　<a href="https://github.com/QuasarYard/PalmDesk-Releases/releases/download/v0.6.0/PalmDesk-0.6.0-Android.apk">手机直接下载 APK</a></p>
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
- 安卓只需安装 PalmDesk。要连接锁屏或刚重启的电脑，当前版本还需电脑上的系统 Tailscale 和支持远程桌面主机的 Windows 版本。请先检查电脑端「外出访问」。
- Windows 安装包暂未做 Authenticode 签名。可对照 [SHA-256 校验值](https://github.com/QuasarYard/PalmDesk-Releases/releases/latest/download/SHA256SUMS.txt)核实文件。预览版用户切换到安卓正式版需要重新配对一次。

[使用指南](https://quasaryard.github.io/PalmDesk-Releases/#guide) · [常见问题](https://quasaryard.github.io/PalmDesk-Releases/#faq) · [历史版本](https://github.com/QuasarYard/PalmDesk-Releases/releases)

此仓库仅提供下载网页、说明与公开发布文件。请勿在公开页面提交配对码、设备地址、密钥或登录信息。
