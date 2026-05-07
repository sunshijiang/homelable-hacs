# Homelable for Home Assistant

## 开发中（WIP）
/!\ 注意 /!\
本项目仍在开发中。如果你愿意测试并提供反馈，非常欢迎。

在 Home Assistant 中，以交互式拓扑图的方式可视化并监控你的家庭实验室网络。

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

这是 [Homelable](https://github.com/Pouzor/homelable) 的 Home Assistant 集成版本，已打包为可通过 [HACS](https://hacs.xyz/) 安装的自定义仓库。

如果你需要独立版（Docker / LXC / Web），请查看 [Pouzor/homelable](https://github.com/Pouzor/homelable)。

## 功能

- **交互式拓扑图**：作为完整的 Lovelace 面板使用，支持平移、缩放、拖拽与分组。
- **网络发现**：基于 nmap 扫描，可选 ARP / OS 指纹识别。
- **实时状态检查**：支持 ping、HTTP、TCP 或 SSH。
- **丰富建模**：支持 11 类节点（路由器、交换机、服务器、Proxmox、VM、LXC、NAS、IoT、无线 AP 等）和 5 类连接（以太网、Wi-Fi、IoT、VLAN、虚拟连接）。

## 截图

<img width="2627" height="1466" alt="homelable-canvas (8)" src="https://github.com/user-attachments/assets/b20c06c8-c042-408c-9fa5-455eb346d00a" />

## 安装

### HACS（推荐）

1. 打开 **HACS → 集成 → ⋮ → 自定义仓库**。
2. 添加 `https://github.com/Pouzor/homelable-hacs`，类别选择 **Integration**。
3. 安装 **Homelable**。
4. 重启 Home Assistant。
5. 打开 **设置 → 设备与服务 → 添加集成**，搜索 “Homelable”。

### 手动安装

1. 将 `custom_components/homelable/` 复制到你的 HA `config/custom_components/`。
2. 重启 Home Assistant。
3. 按上面的 UI 步骤添加集成。

### 要求

- Home Assistant **2024.1** 或更高版本。
- 主机上可用 `nmap`。（HAOS 通常已包含；Container / Core 用户可能需要自行安装，见[扫描器权限](#扫描器权限)。）

## 配置

配置完全通过 UI（config flow）完成。系统会要求填写：

| 字段 | 默认值 | 说明 |
| --- | --- | --- |
| 网络范围 | `192.168.1.0/24` | 要扫描的 CIDR 网段，多个网段用逗号分隔 |
| 扫描间隔 | 60 分钟 | 查找新设备的频率 |
| 状态检查间隔 | 60 秒 | 刷新节点状态的频率 |

之后可在该集成的 **配置** 菜单中修改这些值。

## 使用

完成设置后，侧边栏会出现 **Homelable** 入口。进入后：

1. **运行扫描**，发现已配置网段中的设备。
2. **批准** 发现的设备，将其作为节点放到画布上。
3. **连接** 节点并选择合适的连接类型。
4. **保存** 画布（需要手动保存，不会自动保存）。

扫描历史、隐藏设备以及扫描配置都在侧边面板中。

## 扫描器权限

完整发现能力（ARP、OS 检测、SYN 扫描）需要原始套接字权限。如果没有原始访问权限，扫描器会退回到 TCP connect 扫描——仍然可用，但速度较慢，且无法获取 MAC 地址或 OS 指纹。

| 安装类型 | 说明 |
| --- | --- |
| **HAOS / Supervised** | 计划提供具备完整权限的配套加载项。 |
| **Container** | 使用 `CAP_NET_RAW` 运行 HA 容器，或在容器内执行 `setcap cap_net_raw+ep $(which nmap)`。 |
| **Core** | 在主机上执行 `setcap cap_net_raw+ep $(which nmap)`。 |

## 路线图

- 为每个画布节点创建 HA 实体（`sensor.homelable_<id>`、`binary_sensor.homelable_<id>_online`）。
- 设备注册表：每个画布节点对应一个 HA 设备。
- 服务：`homelable.scan_now`、`homelable.approve_device`、`homelable.refresh_status`。
- 事件：`homelable_node_offline`、`homelable_node_online`、`homelable_device_discovered`。
- 稳定并获得真实用户反馈后提交 HACS 默认列表。

请查看 [issue tracker](https://github.com/Pouzor/homelable-hacs/issues) 获取实时列表。

## 贡献

欢迎提交 issue 和 pull request。请注意：

- 对于非平凡更改，请先开 issue 以便对齐范围。
- 保持 PR 聚焦，并为行为变更添加测试。
- 使用 [Conventional Commits](https://www.conventionalcommits.org/)（`feat:`、`fix:`、`chore:`、`docs:`、`test:`、`refactor:`）。

## 许可证

[MIT](LICENSE) © Pouzor
