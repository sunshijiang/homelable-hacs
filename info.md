# Homelable

在 Home Assistant 中，以交互式拓扑图的方式可视化并监控你的家庭实验室网络。

## 功能

- 作为 Lovelace 面板显示交互式网络拓扑画布
- 基于 nmap 的本地网络扫描与服务指纹识别
- 实时状态监控（ping/HTTP/SSH/TCP）
- 覆盖路由器、交换机、服务器、Proxmox + VM/LXC、NAS、IoT、AP 等 11 类节点
- 画布通过 HA Storage 持久化，无需外部数据库
- 使用 HA 原生认证，无需额外登录

## 设置

通过 **设置 → 设备与服务 → 添加集成 → “Homelable”** 添加。

你需要配置要扫描的网络范围以及扫描/检查间隔。
