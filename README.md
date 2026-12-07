# Xbox_Cloud_regoin_Fix

# 🎮 xCloud Region Switcher (No Ping Loss)

A lightweight Manifest V3 Chrome extension that unlocks region-restricted Xbox Cloud Gaming (`xbox.com/play`) access **without routing your game stream through a VPN**—keeping your original connection speed and lowest possible ping intact.

---

## ⚡ How It Works

Unlike traditional VPNs that tunnel all your video and input traffic through distant servers (causing high latency and input lag), **xCloud Region Switcher** uses Chrome's `declarativeNetRequest` API to inject an `X-Forwarded-For` HTTP header exclusively into Xbox's authentication and catalog API requests (`xboxlive.com`, `xbox.com`, and `gamepass.com`).

* **Login & Region Check:** Spoofed to a supported region of your choice.
* **WebRTC Video & Controller Stream:** Connects directly over your normal internet connection with **zero VPN overhead**.

---

## 🌍 Supported Regions

* **Europe:** UK (London), Germany (Frankfurt), Netherlands
* **North America:** US East (Virginia)
* **Asia-Pacific:** Japan (Tokyo), Australia (Sydney)
* **Middle East:** UAE *(Experimental)*

---

## 🚀 Installation (via PowerShell)

1. Open **Windows PowerShell** and run the following command to download and extract the extension directly to your Desktop:
   ```powershell
   $dest = "$HOME\Desktop\xcloud-region-switcher"; Invoke-WebRequest -Uri "[https://github.com/bdwn34748-lab/Xbox_Cloud_regoin_Fix/archive/refs/heads/main.zip](https://github.com/bdwn34748-lab/Xbox_Cloud_regoin_Fix/archive/refs/heads/main.zip)" -OutFile "$env:TEMP\xcloud.zip"; Expand-Archive -Path "$env:TEMP\xcloud.zip" -DestinationPath $dest -Force; Remove-Item "$env:TEMP\xcloud.zip"; explorer $dest
   ```
2. Open Google Chrome (or any Chromium-based browser like Edge or Brave) and navigate to:
   ```text
   chrome://extensions/
   ```
3. Enable **Developer mode** using the toggle in the top-right corner.
4. Click **Load unpacked** and select the extracted folder (`Xbox_Cloud_regoin_Fix-main`) inside `Desktop\xcloud-region-switcher` containing `manifest.json`.
5. Pin the **xCloud Region Switcher** icon to your browser toolbar.

---

## 🎯 Usage

1. Open **`https://www.xbox.com/play`** *(Note: Use `xbox.com/play` rather than `play.xbox.com` for reliable header-based region unlocking)*.
2. Click the **xCloud Region Switcher** icon in your toolbar.
3. Choose a supported server region geographically closest to you for the best matchmaking and latency.
4. Click **Apply & Reload**.
5. Once the page reloads, the region lock is bypassed and the green **Play** button becomes available.

---

## 📁 Project Structure

```text
xcloud-region-switcher/
├── manifest.json   # Extension configuration and declarativeNetRequest permissions
├── popup.html      # Extension popup user interface
├── popup.js        # Dynamic header modification and tab reload logic
└── icon.png        # Extension toolbar & store icon
```

---

## ⚠️ Disclaimer

This project is an independent open-source utility created for educational and personal accessibility purposes. It is not affiliated with, endorsed by, or connected to Microsoft or Xbox.
