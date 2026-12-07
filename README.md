<div align="center">

![xCloud Region Switcher Banner](assets/banner.png)

<img src="icon.png" alt="xCloud Region Switcher Icon" width="96" />

# xCloud Region Switcher (No Ping Loss)

**Spoof region headers for Xbox Cloud Gaming without routing video traffic through a VPN.**

![Manifest V3](https://img.shields.io/badge/Manifest-V3-107c10?style=flat-square)
![Version](https://img.shields.io/badge/Version-1.0-1a1a1a?style=flat-square)
![Browser](https://img.shields.io/badge/Browser-Chrome%20%7C%20Edge%20%7C%20Chromium-0e6b0e?style=flat-square)

</div>

---

## Overview

**xCloud Region Switcher** is a lightweight Chromium extension (Manifest V3) that lets you switch your Xbox Cloud Gaming region directly from the browser toolbar. Instead of tunneling your entire connection through a VPN—which adds latency and reduces stream quality—it uses Chrome's `declarativeNetRequest` API to inject an `X-Forwarded-For` header on Xbox web requests while leaving your media stream on your direct connection.

---

## How It Works

```mermaid
flowchart LR
    A["Select Region in Popup"] --> B["Save IP to chrome.storage.local"]
    B --> C["Update declarativeNetRequest Rules"]
    C --> D["Inject X-Forwarded-For Header"]
    D --> E["Reload Active xbox.com Tab"]
```

When you select a region and click **Apply & Reload**, the extension updates dynamic header-modification rules for:

- `*://*.xbox.com/*`
- `*://*.xboxlive.com/*`
- `*://*.gamepass.com/*`

Only `xmlhttprequest`, `main_frame`, and `sub_frame` requests receive the `X-Forwarded-For` header. Selecting **Disabled (Default IP)** removes all dynamic rules and restores your default connection.

---

## Supported Regions

| Region | Spoofed IP |
| :--- | :--- |
| **Disabled (Default IP)** | *(None — rules cleared)* |
| **Europe (UK - London)** | `185.86.151.11` |
| **Europe (Germany - Frankfurt)** | `185.220.101.1` |
| **Europe (Netherlands)** | `149.154.167.91` |
| **US East (Virginia)** | `13.107.21.200` |
| **Asia (Japan - Tokyo)** | `20.42.65.92` |
| **Australia (Sydney)** | `13.70.65.134` |
| **Middle East (UAE - Experimental)** | `20.195.45.10` |

---

## Installation (Developer Mode)

1. Download or clone this repository to your computer.
2. Open your Chromium-based browser and navigate to `chrome://extensions` (or `edge://extensions`).
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the folder containing `manifest.json`.
5. Pin **xCloud Region Switcher (No Ping Loss)** to your toolbar, open [xbox.com/play](https://www.xbox.com/play), pick a region, and click **Apply & Reload**.

---

## Project Structure

| File | Purpose |
| :--- | :--- |
| `manifest.json` | Manifest V3 configuration, permissions (`declarativeNetRequest`, `storage`), and host rules |
| `popup.html` | Dark-themed extension popup UI (`220px`) with region selector |
| `popup.js` | Handles `chrome.storage.local` persistence, dynamic header rules, and tab reload |
| `icon.png` | Extension icon (`16px`, `48px`, `128px`) |
| `assets/banner.png` | Repository header banner |

---

## Permissions

- **`declarativeNetRequest`**: Modifies `X-Forwarded-For` request headers on Xbox domains.
- **`storage`**: Remembers your selected region in `chrome.storage.local`.
- **Host permissions**: Scoped strictly to `*.xbox.com`, `*.xboxlive.com`, and `*.gamepass.com`.
