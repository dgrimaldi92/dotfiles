pragma Singleton
import QtQuick
import Quickshell

QtObject {
    id: root

    readonly property QtObject data: QtObject {

        // ── Magnification ──────────────────────────────────────────────
        // How many icon slots the magnification wave spans on each side
        property real falloff: 3

        // Peak scale addition at the hovered icon (e.g. 0.5 = 50% larger)
        property real scaleFactor: 0.6

        // Damping divisor for non-peak icons; higher = sharper drop-off
        property real damp: 1.0

        // Debounce time
        property int dockDwell: 600


        // ── Layout ─────────────────────────────────────────────────────
        property int iconSize: 52           // "1rem" base px (also drives breadth)
        property int referenceWidth: 1920   // screen width where 1rem == iconSize
        property real zoom: 1.25             // manual multiplier (1.5 = 50% bigger everywhere)

        // CSS-like sizing, usable from anywhere as plain variables.
        // Pinned to the first screen; reactive to resolution changes.
        readonly property var primaryScreen: Quickshell.screens.length > 0 ? Quickshell.screens[0] : null
        readonly property real uiScale: (primaryScreen?.width ?? referenceWidth) / referenceWidth * zoom
        readonly property int rem: Math.round(iconSize * uiScale)

        property string orientation: "horizontal"  // "horizontal" | "vertical"
        property var apps: [
            
            // {
            //     name: "Folder",
            //     icon: "",
            //     exec: ["env","QS_PATH='file:///home/dav/pCloudDrive'", "QS_APP_ID='file-manager'", "qs", "-p", ".config/quickshell/Manager.qml"],
            //     class: "file-manager"
            // },
            {
                name: "Folder",
                icon: "",
                exec: [ "uwsm-app", "--", "pcmanfm-qt", "/home/dav/pCloudDrive" ],
                class: "pcmanfm-qt"
            },
            {
                name: "Browser",
                icon: "󰌀",
                exec: [ "uwsm-app", "--", "brave-origin"],
                class: "brave-origin"
            },
            {
                name: "Xmind",
                icon: "",
                exec: ["uwsm-app", "--", "xmind","--ozone-platform=x11","--force-device-scale-factor=1.5", "--enable-smooth-scrolling"],
                class: "Xmind"
            },
            {
                name: "Obsidian",
                icon: "",
                exec: ["OBSIDIAN_USE_WAYLAND=1", "uwsm-app", "--", "obsidian", "-enable-features=UseOzonePlatform", "-ozone-platform=wayland" 
],
                class: "md.obsidian.Obsidian"
            },
            {
                name: "",
                icon: "",
                exec: [],
                class: ""
            },
            {
                name: "Terminal",
                icon: "",
                exec: ["ghostty"],
                class: "com.mitchellh.ghostty"
            },
            {
                name: "Neovim",
                icon: "",
                exec: ["setsid", "uwsm-app", "--", "ghostty", "-e", "nvim"],
                class: "nvim"
            },
             {
                name: "Pi",
                icon: "󰐀",
                exec: ["setsid", "uwsm-app", "--", "ghostty", "-e", "pi"],
                class: "pi"
            }, 
            {
                name: "WhatsApp",
                icon: "󰖣",
                exec: ["zapzap"],
                class: "com.rtosta.zapzap"
            },
            // {
            //     name: "Files",
            //     icon: "system-file-manager",
            //     exec: "thunar",
            //     class: ""
            // },     
            {
                name: "",
                icon: "",
                exec: [],
                class: ""
            },
            {
                name: "ChatGPT",
                icon: "",
                exec: ["omarchy-launch-webapp","https://chatgpt.com"],
                class: "brave-chatgpt.com__-Default"
            },
            {
                name: "Grok",
                icon: "",
                exec: ["omarchy-launch-webapp","https://grok.com"],
                class: "brave-grok.com__-Default"
            },
            {
                name: "Claude",
                icon: "",
                exec: [ "omarchy-launch-webapp","https://claude.ai"],
                class: "brave-claude.ai__-Default"
            },
            {
                name: "Gemini",
                icon: "󰫢",
                exec: [ "omarchy-launch-webapp","https://gemini.google.com"],
                class: "brave-gemini.google.com__-Default"
            },
            {
                name: "",
                icon: "",
                exec: [],
                class: ""
            },
            {
                name: "Gmail",
                icon: "󰊫",
                exec: ["omarchy-launch-webapp","https://gmail.com"],
                class: "brave-gmail.com__-Default"
            }, 
            {
                name: "Google Documents",
                icon: "",
                exec: ["omarchy-launch-webapp","https://docs.google.com/document"],
                class: "brave-docs.google.com__document-Default"
            },
            {
                name: "Youtube",
                icon: "",
                exec: ["omarchy-launch-webapp","https://youtube.com"],
                class: "brave-youtube.com__-Default"
            }, 
            {
                name: "Steam",
                icon: "",
                exec: ["uwsm-app", "--", "steam"],
                class: "steam"
            },
            {
                name: "RetroArch",
                icon: "󰯉",
                exec: ["uwsm-app", "--", "retroarch"],
                class: ""
            },
            {
                name: "Heroic",
                icon: "󰖺",
                exec: ["uwsm-app", "--", "heroic"],
                class: "heroic"
            },

        ]
        // property Gradient glassGradient: Gradient {
        //     orientation: Gradient.Vertical
        //     GradientStop { position: 0.00; color: "#D9FFFFFF" }  // top specular
        //     GradientStop { position: 0.06; color: "#38FFFFFF" }
        //     GradientStop { position: 0.12; color: "#14FFFFFF" }
        //     GradientStop { position: 0.30; color: "#0DB4D2FF" }  // glass body
        //     GradientStop { position: 0.48; color: "#08A0C8FF" }
        //     // GradientStop { position: 0.50; color: "#2EFFFFFF" }  // mid crease
        //     // GradientStop { position: 0.52; color: "#08A0C8FF" }
        //     GradientStop { position: 0.75; color: "#0FB4CDFF" }  // lower body
        //     GradientStop { position: 0.88; color: "#1FC8E1FF" }
        //     GradientStop { position: 0.94; color: "#66FFFFFF" }  // bottom rim
        //     GradientStop { position: 1.00; color: "#0DFFFFFF" }
        // } 
    }
}
