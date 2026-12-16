-- o.launch_on_start("quickshell")
-- o.launch_on_start("ghostty")
-- -- o.exec_on_start("systemctl --user start hyprland-session.target")
-- o.exec_on_start("systemctl --user enable --now hyprpolkitagent.service")
--
-- -- Slow app launch fix -- set systemd vars.
-- o.exec_on_start("sh -c 'pgrep -x pcloudcc >/dev/null || pcloudcc -n -u giulylike@gmail.com -d'")
-- o.exec_on_start("systemctl --user import-environment $(env | cut -d'=' -f 1)")
-- -- o.exec_on_start("systemctl --user enable --now hyprwhspr.service")
-- o.exec_on_start("dbus-update-activation-environment --systemd --all")
-- o.exec_on_start("systemctl --user start pipewire pipewire-pulse wireplumber")
-- o.exec_on_start("systemctl start bluetooth")
-- o.exec_on_start("systemctl start openrazer-daemon")
-- o.exec_on_start("systemctl start hyprwhspr")
--
-- -- o.exec_on_start("hyprpaper") -- sudo pacman -R hyprpaper
--
-- o.exec_on_start("wl-paste --type text --watch cliphist store")
-- o.exec_on_start("wl-paste --type image --watch cliphist store")
-- o.exec_on_start("hyprpm reload -n")

-- 1. ENVIRONMENT SETUP (Do this first!)
-- These commands ensure all subsequent apps know where Wayland/DBus is.
o.exec_on_start("dbus-update-activation-environment --systemd --all")
o.exec_on_start("systemctl --user import-environment $(env | cut -d'=' -f 1)")

-- 2. APPLY darl mode
o.exec_on_start("gsettings set org.gnome.desktop.interface color-scheme prefer-dark")

-- 3. CLIPBOARD PERSISTENCE (Crucial for your zapzap issue)
-- This must run early so it is ready to catch copies immediately.
o.exec_on_start("wl-clip-persist --clipboard regular")

-- 4. ESSENTIAL SERVICES
o.exec_on_start("systemctl --user enable --now hyprpolkitagent.service")
o.exec_on_start("systemctl --user start pipewire pipewire-pulse wireplumber")
o.exec_on_start("systemctl --user start bluetooth")
o.exec_on_start("systemctl --user start openrazer-daemon")
-- o.exec_on_start("systemctl --user start hyprwhspr")

-- 5. APPLICATIONS
o.launch_on_start("quickshell")
o.launch_on_start("tmux new -s dav")
o.launch_on_start("steam -bigpicture")

-- Slow app launch fix
o.exec_on_start("sh -c 'pgrep -x pcloudcc >/dev/null || pcloudcc -n -u giulylike@gmail.com -d'")

-- 6. BLUETOOTH AUTO-CONNECT (OPS v1 only)
-- o.exec_on_start("sh -c 'sleep 3 && echo Connect C3:94:B8:A0:3B:06 | timeout 5 bluetoothctl >/dev/null 2>&1'" )

-- 7. UTILITIES
o.exec_on_start("wl-paste --type text --watch cliphist store")
o.exec_on_start("wl-paste --type image --watch cliphist store")
o.exec_on_start("hyprpm reload -n")
