-- Refer to https://wiki.hypr.land/Configuring/Basics/Variables/

-- Read color.toml and strip the # prefix, just like {{ variable_strip }}
local function load_colors(path)
	local colors = {}
	local f = io.open(path, "r")
	if not f then
		return colors
	end
	for line in f:lines() do
		local key, hex = line:match('^(%w+)%s*=%s*"#([0-9a-fA-F]+)"')
		if key then
			colors[key] = hex
		end
	end
	f:close()
	return colors
end

local c = load_colors(os.getenv("HOME") .. "/.config/theme/color.toml")

-- Gradients use the table form { colors = {...}, angle = N } under a nested
-- `col = {}` table — NOT a "rgba(..) rgba(..) 45deg" string with a dotted key.
-- The string form is what caused `invalid color`. See looknfeel.lua for the idiom.
-- local active_border_color = { colors = { "rgba(33ccffee)", "rgba(00ff99ee)" }, angle = 45 }
-- local inactive_border_color = "rgba(595959aa)"

hl.config({
	general = {
		gaps_in = 4,
		gaps_out = 8,
		border_size = 1,

		col = {
			active_border = { colors = { "rgba(bb9af7ee)" }, angle = 45 },
			inactive_border = "rgba(414868aa)",
		},

		resize_on_border = true,
		extend_border_grab_area = 15,
		hover_icon_on_border = true,
		allow_tearing = false,
		layout = "dwindle",
	},

	decoration = {

		rounding = 8, -- glass panels are rounder
		active_opacity = 0.99, -- translucency is what sells "liquid"
		inactive_opacity = 0.90,
		dim_inactive = true,
		dim_strength = 0.1,

		blur = {
			enabled = true,
			size = 8, -- smaller size + passes = tighter, glassier
			passes = 3,
			brightness = 1.15,
			contrast = 0.9, -- slightly lower = milkier glass
			vibrancy = 0.1696, -- this is the iridescence knob, 0.2 is subtle
			vibrancy_darkness = 0.3,
			noise = 0.02, -- frosted grain, key to the Apple look
			new_optimizations = true,
			ignore_opacity = true, -- blur shows through translucent windows
			xray = false,
			popups = true, -- blur menus/tooltips too
			special = true, -- blur special workspace
			aurora = { intensity = 1 },
			glass = {
				size = 512,
			},
			-- https://wiki.hypr.land/configuring/core/config-options/#blur-variants
			-- Blur pattern variant. May significantly increase GPU and CPU usage;
			-- doesn't work with application without gpu accelarion like foot, wait until they optimize it
			-- variant = "acrylic", -- similar to liquid glass
			-- acrylic = { refraction = 48, bulb = 20, clarity = 0.5, tint = 0x0aDDEEFF, aberration = 0.2 },
		},

		shadow = {
			enabled = true,
			range = 24,
			render_power = 3,
			color = "rgba(1a1b26ee)", -- soft, diffuse depth
		},
	},

	group = {
		col = {
			border_active = active_border_color,
			border_inactive = inactive_border_color,
		},

		groupbar = {
			font_size = 12,
			font_family = "monospace",
			font_weight_active = "ultraheavy",
			font_weight_inactive = "normal",
			indicator_height = 0,
			indicator_gap = 5,
			height = 22,
			gaps_in = 5,
			gaps_out = 0,
			text_color = "rgb(ffffff)",
			text_color_inactive = "rgba(ffffff90)",
			col = {
				active = "rgba(00000040)",
				inactive = "rgba(00000020)",
			},
			gradients = true,
			gradient_rounding = 0,
			gradient_round_only_edges = false,
		},
	},

	-- animations = {
	-- 	enabled = true,
	-- },
})

-- Default animations, see https://wiki.hypr.land/Configuring/Advanced-and-Cool/Animations/
hl.curve("easeOutQuint", { type = "bezier", points = { { 0.23, 1 }, { 0.32, 1 } } })
hl.curve("easeInOutCubic", { type = "bezier", points = { { 0.65, 0.05 }, { 0.36, 1 } } })
hl.curve("linear", { type = "bezier", points = { { 0, 0 }, { 1, 1 } } })
hl.curve("almostLinear", { type = "bezier", points = { { 0.5, 0.5 }, { 0.75, 1.0 } } })
hl.curve("quick", { type = "bezier", points = { { 0.15, 0 }, { 0.1, 1 } } })

hl.animation({ leaf = "global", enabled = true, speed = 10, bezier = "default" })
hl.animation({ leaf = "border", enabled = true, speed = 5.39, bezier = "easeOutQuint" })
hl.animation({ leaf = "windows", enabled = true, speed = 3.79, bezier = "easeOutQuint" })
hl.animation({ leaf = "windowsIn", enabled = true, speed = 4.1, bezier = "easeOutQuint", style = "popin 87%" })
hl.animation({ leaf = "windowsOut", enabled = true, speed = 1.49, bezier = "linear", style = "popin 87%" })
hl.animation({ leaf = "fadeIn", enabled = true, speed = 1.73, bezier = "almostLinear" })
hl.animation({ leaf = "fadeOut", enabled = true, speed = 1.46, bezier = "almostLinear" })
hl.animation({ leaf = "fade", enabled = true, speed = 3.03, bezier = "quick" })
hl.animation({ leaf = "layers", enabled = true, speed = 3.81, bezier = "easeOutQuint" })
hl.animation({ leaf = "layersIn", enabled = true, speed = 4, bezier = "easeOutQuint", style = "fade" })
hl.animation({ leaf = "layersOut", enabled = true, speed = 1.5, bezier = "linear", style = "fade" })
hl.animation({ leaf = "fadeLayersIn", enabled = true, speed = 1.79, bezier = "almostLinear" })
hl.animation({ leaf = "fadeLayersOut", enabled = true, speed = 1.39, bezier = "almostLinear" })
hl.animation({ leaf = "workspaces", enabled = false })
hl.animation({ leaf = "specialWorkspace", enabled = true, speed = 3, bezier = "easeOutQuint", style = "slidevert" })

hl.config({
	dwindle = {
		preserve_split = true,
		force_split = 2,
	},

	scrolling = {
		column_width = 0.49,
	},

	master = {
		new_status = "master",
	},

	misc = {
		disable_hyprland_logo = true,
		disable_splash_rendering = true,
		disable_scale_notification = true,
		focus_on_activate = true,
		anr_missed_pings = 3,
		on_focus_under_fullscreen = 1,
		animate_manual_resizes = false,
	},
	binds = {
		hide_special_on_workspace_change = true,
	},
	xwayland = {
		force_zero_scaling = true,
	},
})
