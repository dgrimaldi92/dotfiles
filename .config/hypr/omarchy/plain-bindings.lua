require("hypr.omarchy.bindings.media")
require("hypr.omarchy.bindings.clipboard")
require("hypr.omarchy.bindings.tiling-v2")
require("hypr.omarchy.bindings.utilities")

-- Application bindings without Omarchy's preinstalled web apps, TUIs, or desktop apps.
o.bind("SUPER + RETURN", "Terminal", { omarchy = "terminal" })
o.bind("SUPER + SHIFT + N", "Foot", { launch = "foot" })
o.bind("SUPER + SHIFT + RETURN", "Browser", { omarchy = "browser" })
o.bind("SUPER + SHIFT + F", "File manager", { omarchy = "nautilus" })
o.bind("SUPER + ALT + SHIFT + F", "File manager (cwd)", { omarchy = "nautilus-cwd" })
o.bind("SUPER + SHIFT + B", "Browser", { launch = "brave-origin --incognito" })
-- o.bind("SUPER + SHIFT + ALT + B", "Browser (private)", { omarchy = "browser --incognito" })
o.bind("SUPER + SHIFT + W", "WhatApp", { launch = "zapzap" })
-- o.bind("SUPER + SHIFT + N", "Editor", { omarchy = "editor" })
o.bind(
	"SUPER + SHIFT + O",
	"Obsidian",
	{ launch = "obsidian -enable-features=UseOzonePlatform -ozone-platform=wayland" }
)

o.bind("SUPER + SHIFT + A", "ChatGPT", { webapp = "https://chatgpt.com" })
o.bind("SUPER + SHIFT + ALT + A", "Grok", { webapp = "https://grok.com" })
o.bind("SUPER + SHIFT + G", "Gemini", { webapp = "https://gemini.google.com" })
o.bind("SUPER + SHIFT + C", "Calendar", { webapp = "https://timeanddate.com/calendar" })
o.bind("SUPER + SHIFT + E", "Email", { webapp = "https://gmail.com" })
-- o.bind("SUPER + SHIFT + ALT + G", "WhatsApp", { webapp = "https://web.whatsapp.com/", focus = true })
o.bind("SUPER + SHIFT + Y", "YouTube", { webapp = "https://youtube.com/" })
o.bind("SUPER + SHIFT + S", "Steam", { launch = "steam" })
