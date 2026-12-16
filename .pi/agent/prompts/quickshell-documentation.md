## Core Quickshell types

- [BoundComponent](https://quickshell.org/docs/v0.3.1/types/Quickshell/BoundComponent/): Component loader that allows setting initial properties, primarily useful for escaping cyclic dependency errors. Properties defined on the BoundComponent will be applied to its loaded component, including required properties, and will remain reactive. Functions created with the names of signal handlers will also be attached to signals of the loaded component.
- [ColorQuantizer](https://quickshell.org/docs/v0.3.1/types/Quickshell/ColorQuantizer/): A color quantization utility used for getting prevalent colors in an image, by averaging out the image's color data recursively.
- [DesktopAction](https://quickshell.org/docs/v0.3.1/types/Quickshell/DesktopAction/): An action of a DesktopEntry.
- [DesktopEntries](https://quickshell.org/docs/v0.3.1/types/Quickshell/DesktopEntries/): Index of desktop entries according to the desktop entry specification. Primarily useful for looking up icons and metadata from an id, as there is currently no mechanism for usage based sorting of entries and other launcher niceties.
- [DesktopEntry](https://quickshell.org/docs/v0.3.1/types/Quickshell/DesktopEntry/): A desktop entry. See DesktopEntries for details.
- [EasingCurve](https://quickshell.org/docs/v0.3.1/types/Quickshell/EasingCurve/): Directly accessible easing curve as used in property animations.
- [Edges](https://quickshell.org/docs/v0.3.1/types/Quickshell/Edges/): Edge flags that can be combined with the `|` operator.
- [ElapsedTimer](https://quickshell.org/docs/v0.3.1/types/Quickshell/ElapsedTimer/): The ElapsedTimer measures time since its last restart, and is useful for determining the time between events that don't supply it.
- [ExclusionMode](https://quickshell.org/docs/v0.3.1/types/Quickshell/ExclusionMode/): Panel exclusion mode. See PanelWindow.exclusionMode.
- [FloatingWindow](https://quickshell.org/docs/v0.3.1/types/Quickshell/FloatingWindow/): Standard toplevel operating system window that looks like any other application.
- [Intersection](https://quickshell.org/docs/v0.3.1/types/Quickshell/Intersection/): Intersection strategy for Regions. See Region.intersection.
- [LazyLoader](https://quickshell.org/docs/v0.3.1/types/Quickshell/LazyLoader/): The LazyLoader can be used to prepare components that don't need to be created immediately, such as windows that aren't visible until triggered by another action. It works on creating the component in the gaps between frame rendering to prevent blocking the interface thread. It can also be used to preserve memory by loading components only when you need them and unloading them afterward.
- [ObjectComparison](https://quickshell.org/docs/v0.3.1/types/Quickshell/ObjectComparison/): ScriptModel value comparison mode.
- [ObjectModel](https://quickshell.org/docs/v0.3.1/types/Quickshell/ObjectModel/): Typed view into a list of objects. Works as a QML Data Model, allowing efficient interaction with components that act on models.
- [PanelWindow](https://quickshell.org/docs/v0.3.1/types/Quickshell/PanelWindow/): Decorationless window attached to screen edges by anchors.
- [PersistentProperties](https://quickshell.org/docs/v0.3.1/types/Quickshell/PersistentProperties/): PersistentProperties holds properties declared in it across a reload, which is often useful for things like keeping expandable popups open and styling them.
- [PopupAdjustment](https://quickshell.org/docs/v0.3.1/types/Quickshell/PopupAdjustment/): Adjustment strategy for popups that do not fit on screen. See PopupAnchor.adjustment. Adjustment flags can be combined with the `|` operator.
- [PopupAnchor](https://quickshell.org/docs/v0.3.1/types/Quickshell/PopupAnchor/): Anchorpoint or positioner for popup windows.
- [PopupWindow](https://quickshell.org/docs/v0.3.1/types/Quickshell/PopupWindow/): Popup window that can display in a position relative to a floating or panel window.
- [QsMenuAnchor](https://quickshell.org/docs/v0.3.1/types/Quickshell/QsMenuAnchor/): Display anchor for platform menus.
- [QsMenuButtonType](https://quickshell.org/docs/v0.3.1/types/Quickshell/QsMenuButtonType/): Button type associated with a QsMenuEntry. Enum with variants: None (no checkbox or radiobutton), CheckBox (draws a checkbox), RadioButton (draws a radiobutton).
- [QsMenuEntry](https://quickshell.org/docs/v0.3.1/types/Quickshell/QsMenuEntry/): Uncreatable menu entry with properties: `icon` (URL for the menu item's icon), `text`, `isSeparator`, `checkState`, `hasChildren`, `buttonType`, `enabled`. Provides `display(parentWindow, relativeX, relativeY)` to show a platform menu, and emits `triggered()` signal.
- [QsMenuHandle](https://quickshell.org/docs/v0.3.1/types/Quickshell/QsMenuHandle/): Uncreatable menu handle for QsMenuOpener. Emits `menuChanged()` signal.
- [QsMenuOpener](https://quickshell.org/docs/v0.3.1/types/Quickshell/QsMenuOpener/): Provides access to children of a QsMenuEntry. Has `menu` property (the QsMenuHandle to retrieve children from) and `children` property (ObjectModel of QsMenuEntry children).
- [QsWindow](https://quickshell.org/docs/v0.3.1/types/Quickshell/QsWindow/): Base class of Quickshell windows. Properties include `screen`, `color`, `height`, `width`, `implicitWidth`, `implicitHeight`, `visible`, `mask` (clickthrough Region), `devicePixelRatio`, `contentItem`, `backingWindowVisible`, `surfaceFormat`, `windowTransform`. Provides coordinate mapping functions: `itemPosition()`, `itemRect()`, `mapFromItem()`. Can be used as an attached object (`QSWindow`) for any Item subclass.
- [Quickshell](https://quickshell.org/docs/v0.3.1/types/Quickshell/Quickshell/): Singleton providing access to Quickshell core functionality. Properties: `cacheDir`, `stateDir`, `dataDir`, `shellDir`, `workingDirectory`, `processId`, `clipboardText`, `screens`, `watchFiles`. Functions: `execDetached()`, `reload(hard)`, `iconPath()`, `env()`, `cachePath()`, `shellPath()`, `statePath()`, `dataPath()`, `inhibitReloadPopup()`. Signals: `lastWindowClosed()`, `reloadCompleted()`, `reloadFailed(errorString)`.
- [QuickshellSettings](https://quickshell.org/docs/v0.3.1/types/Quickshell/QuickshellSettings/): Uncreatable accessor for Quickshell settings. Properties: `workingDirectory`, `watchFiles` (auto-reload on file changes). Signal: `lastWindowClosed()`.
- [Region](https://quickshell.org/docs/v0.3.1/types/Quickshell/Region/): A composable region used as a mask (e.g., for QsWindow.mask). Properties: `x`, `y`, `width`, `height`, `item` (overrides x/y/width/height), `shape` (Rect or Ellipse), `intersection` (how it interacts with parent region). Supports nesting for complex regions. Emits `changed()` and `childrenChanged()` signals.
- [RegionShape](https://quickshell.org/docs/v0.3.1/types/Quickshell/RegionShape/): Shape of a Region. Variants: `Rect`, `Ellipse`.
- [Reloadable](https://quickshell.org/docs/v0.3.1/types/Quickshell/Reloadable/): The base class of all types that can be reloaded. Reloadables attempt to take specific state from previous config revisions if possible (e.g., ProxyWindowBase, PersistentProperties). Has `reloadableId` property for matching objects across config revisions for smoother reloading.
- [Retainable](https://quickshell.org/docs/v0.3.1/types/Quickshell/Retainable/): Attached property that allows objects to be kept around after they would normally be destroyed (useful for exit transitions). Properties: `retained` (readonly). Functions: `lock()`, `unlock()`, `forceUnlock()`. Signals: `aboutToDestroy()`, `dropped()`.
- [RetainableLock](https://quickshell.org/docs/v0.3.1/types/Quickshell/RetainableLock/): A helper for easily using Retainable with extra safety and ease of use. Properties: `object`, `locked`, `retained` (readonly). Re-exposes relevant properties of the retained object. Emits `aboutToDestroy()` and `dropped()` signals.
- [Scope](https://quickshell.org/docs/v0.3.1/types/Quickshell/Scope/): Convenience type equivalent to setting `Reloadable.reloadableId` for all children. Does not work for visible Item widgets. Used to create reload scopes (e.g., inside Variants).
- [ScriptModel](https://quickshell.org/docs/v0.3.1/types/Quickshell/ScriptModel/): QML Data Model that generates model operations based on changes to a JavaScript expression attached to `values`. Use when you would otherwise use a JS expression as a model and data changes over time. Properties: `values` (list of values to reflect), `objectProp` (property for comparing JS objects).
- [ShellRoot](https://quickshell.org/docs/v0.3.1/types/Quickshell/ShellRoot/): Optional root config element that extends Scope. Allows some settings to be specified inline. Has `settings` property (QuickshellSettings).
- [Singleton](https://quickshell.org/docs/v0.3.1/types/Quickshell/Singleton/): All singletons should inherit from this type. Extends Scope.
- [SystemClock](https://quickshell.org/docs/v0.3.1/types/Quickshell/SystemClock/): Enum/view into the system's clock that updates at hour, minute, or second intervals depending on `precision`. Properties: `hours`, `minutes`, `seconds`, `precision`, `enabled`. Variants: `Hours`, `Minutes`, `Seconds`.
- [TransformWatcher](https://quickshell.org/docs/v0.3.1/types/Quickshell/TransformWatcher/): Monitors all properties that affect the geometry of two Items relative to each other. Properties: `a`, `b` (the two Items), `commonParent` (optional optimization), `transform` (readonly, updated when geometry changes).
- [Variants](https://quickshell.org/docs/v0.3.1/types/Quickshell/Variants/): Creates and destroys instances of the given component when the given property changes. Similar to Repeater but for non-Item objects and acts as a reload scope. Each non-duplicate value in `model` creates a new instance of `delegate` with a `modelData` property. Properties: `model`, `delegate`, `instances` (readonly).

## Quickshell.Bluetooth

Bluetooth API module. Exposes Bluetooth management APIs provided by the BlueZ DBus interface.

- [Bluetooth](https://quickshell.org/docs/v0.3.1/types/Quickshell.Bluetooth/Bluetooth/): Singleton providing access to bluetooth devices and adapters. Properties: `adapters` (ObjectModel of BluetoothAdapter), `defaultAdapter` (BluetoothAdapter), `devices` (ObjectModel of BluetoothDevice).
- [BluetoothAdapter](https://quickshell.org/docs/v0.3.1/types/Quickshell.Bluetooth/BluetoothAdapter/): Uncreatable Bluetooth adapter. Properties: `enabled`, `dbusPath` (readonly), `discoverableTimeout`, `discoverable`, `name` (readonly), `devices` (ObjectModel of BluetoothDevice), `pairable`, `pairableTimeout`, `state` (BluetoothAdapterState), `discovering`, `adapterId` (readonly). 
- [BluetoothAdapterState](https://quickshell.org/docs/v0.3.1/types/Quickshell.Bluetooth/BluetoothAdapterState/): Enum for power state of a Bluetooth adapter. Variants: `Disabled`, `Enabling`, `Enabled`, `Disabling`, `Blocked` (blocked by rfkill).
- [BluetoothDevice](https://quickshell.org/docs/v0.3.1/types/Quickshell.Bluetooth/BluetoothDevice/): Uncreatable tracked Bluetooth device. Properties: `batteryAvailable`, `battery`, `pairing`, `icon`, `blocked`, `bonded`, `address`, `connected`, `name`, `paired`, `state` (BluetoothDeviceState), `trusted`, `adapter`, `dbusPath`, `deviceName`, `wakeAllowed`. Functions: `connect()`, `disconnect()`, `pair()`, `cancelPair()`, `forget()`.
- [BluetoothDeviceState](https://quickshell.org/docs/v0.3.1/types/Quickshell.Bluetooth/BluetoothDeviceState/): Enum for connection state of a Bluetooth device. Variants: `Disconnected`, `Connecting`, `Connected`, `Disconnecting`.

## Quickshell.DBusMenu

Types related to DBusMenu (used in system tray).

- [DBusMenuHandle](https://quickshell.org/docs/v0.3.1/types/Quickshell.DBusMenu/DBusMenuHandle/): Uncreatable handle to a menu tree provided by a remote process. Has `menu` property (DBusMenuItem, readonly).
- [DBusMenuItem](https://quickshell.org/docs/v0.3.1/types/Quickshell.DBusMenu/DBusMenuItem/): Uncreatable menu item shared by an external program via the DBusMenu specification. Extends QsMenuEntry. Properties: `menuHandle` (DBusMenuHandle, readonly). Functions: `updateLayout()`. Signals: `layoutUpdated()`.

## Quickshell.Hyprland

Hyprland specific Quickshell types.

- [GlobalShortcut](https://quickshell.org/docs/v0.3.1/types/Quickshell.Hyprland/GlobalShortcut/): Global shortcut implemented with hyprland_global_shortcuts_v1. Properties: `appid`, `description`, `pressed` (readonly), `name`, `triggerDescription`. Signals: `pressed()`, `released()`.
- [Hyprland](https://quickshell.org/docs/v0.3.1/types/Quickshell.Hyprland/Hyprland/): Singleton providing access to Hyprland state. Properties: `usingLua`, `workspaces` (ObjectModel of HyprlandWorkspace), `requestSocketPath`, `activeToplevel`, `toplevels` (ObjectModel of Toplevel), `focusedMonitor` (HyprlandMonitor), `focusedWorkspace` (HyprlandWorkspace), `eventSocketPath`, `monitors` (ObjectModel of HyprlandMonitor). Functions: `dispatch(request)`, `monitorFor(screen)`, `refreshMonitors()`, `refreshToplevels()`, `refreshWorkspaces()`. Signals: `rawEvent(event)`.
- [HyprlandEvent](https://quickshell.org/docs/v0.3.1/types/Quickshell.Hyprland/HyprlandEvent/): Uncreatable live Hyprland IPC event. Properties: `name` (readonly), `data` (readonly). Functions: `parse(argumentCount)`.
- [HyprlandFocusGrab](https://quickshell.org/docs/v0.3.1/types/Quickshell.Hyprland/HyprlandFocusGrab/): Object for managing input focus grabs via hyprland_focus_grab_v1 wayland protocol. Properties: `active`, `windows`. Signals: `cleared()`.
- [HyprlandMonitor](https://quickshell.org/docs/v0.3.1/types/Quickshell.Hyprland/HyprlandMonitor/): Uncreatable Hyprland monitor. Properties: `name`, `description`, `id`, `lastIpcObject`, `width`, `x`, `y`, `focused`, `activeWorkspace` (HyprlandWorkspace), `height`, `scale`.
- [HyprlandToplevel](https://quickshell.org/docs/v0.3.1/types/Quickshell.Hyprland/HyprlandToplevel/): Uncreatable representation of a window as Hyprland exposes it. Can be used as attached object of Toplevel. Properties: `wayland`, `workspace`, `activated`, `address`, `handle`, `lastIpcObject`, `urgent`, `monitor`.
- [HyprlandWindow](https://quickshell.org/docs/v0.3.1/types/Quickshell.Hyprland/HyprlandWindow/): Uncreatable attached object for setting Hyprland-specific window properties on QsWindow. Properties: `opacity`, `visibleMask` (Region).
- [HyprlandWorkspace](https://quickshell.org/docs/v0.3.1/types/Quickshell.Hyprland/HyprlandWorkspace/): Uncreatable Hyprland workspace. Properties: `lastIpcObject`, `toplevels` (ObjectModel), `urgent`, `active`, `name`, `monitor`, `focused`, `hasFullscreen`, `id`. Functions: `activate()`.

## Quickshell.I3

I3/Sway specific Quickshell types.

- [I3](https://quickshell.org/docs/v0.3.1/types/Quickshell.I3/I3/): Singleton providing I3/Sway IPC integration. Properties: `focusedWorkspace`, `focusedMonitor`, `workspaces` (ObjectModel of I3Workspace), `monitors` (ObjectModel of I3Monitor), `socketPath`. Functions: `dispatch(request)`, `findMonitorByName(name)`, `findWorkspaceByName(name)`, `monitorFor(screen)`, `refreshMonitors()`, `refreshWorkspaces()`. Signals: `rawEvent(event)`, `connected()`.
- [I3Event](https://quickshell.org/docs/v0.3.1/types/Quickshell.I3/I3Event/): Uncreatable I3/Sway IPC event emitted by I3.rawEvent(). Properties: `type` (readonly), `data` (readonly).
- [I3IpcListener](https://quickshell.org/docs/v0.3.1/types/Quickshell.I3/I3IpcListener/): I3/Sway IPC event listener. Properties: `subscriptions` (list of event types to subscribe to). Signals: `ipcEvent(event)`.
- [I3Monitor](https://quickshell.org/docs/v0.3.1/types/Quickshell.I3/I3Monitor/): Uncreatable I3/Sway monitor. Properties: `scale`, `lastIpcObject`, `height`, `width`, `y`, `activeWorkspace`, `focused`, `id`, `focusedWorkspace` (deprecated), `name`, `power`, `x`.
- [I3Workspace](https://quickshell.org/docs/v0.3.1/types/Quickshell.I3/I3Workspace/): Uncreatable I3/Sway workspace. Properties: `monitor`, `active`, `id`, `lastIpcObject`, `num` (deprecated), `number`, `focused`, `urgent`, `name`. Functions: `activate()`.

## Quickshell.Io

Io types.

- [DataStream](https://quickshell.org/docs/v0.3.1/types/Quickshell.Io/DataStream/): Uncreatable data source that can be streamed into a parser. Properties: `parser` (DataStreamParser).
- [DataStreamParser](https://quickshell.org/docs/v0.3.1/types/Quickshell.Io/DataStreamParser/): Uncreatable parser for streamed input data. Signals: `read(data)`.
- [FileView](https://quickshell.org/docs/v0.3.1/types/Quickshell.Io/FileView/): Reader for small to medium files. Properties: `atomicWrites`, `path`, `watchChanges`, `blockLoading`, `adapter` (FileViewAdapter), `loaded` (readonly), `preload`, `blockAllReads`, `blockWrites`, `printErrors`. Functions: `data()`, `reload()`, `setData(data)`, `setText(text)`, `text()`, `waitForJob()`, `writeAdapter()`. Signals: `saved()`, `fileChanged()`, `loadFailed(error)`, `loaded()`, `adapterUpdated()`, `saveFailed(error)`.
- [FileViewAdapter](https://quickshell.org/docs/v0.3.1/types/Quickshell.Io/FileViewAdapter/): Uncreatable adapter base for FileView. Signals: `adapterUpdated()`.
- [FileViewError](https://quickshell.org/docs/v0.3.1/types/Quickshell.Io/FileViewError/): Enum for file view errors. Variants: `Success`, `NotAFile`, `Unknown`, `PermissionDenied`, `FileNotFound`.
- [IpcHandler](https://quickshell.org/docs/v0.3.1/types/Quickshell.Io/IpcHandler/): Handler for IPC message calls. Functions and properties defined on the handler can be accessed via `qs ipc`. Properties: `enabled`, `target` (required, unique).
- [JsonAdapter](https://quickshell.org/docs/v0.3.1/types/Quickshell.Io/JsonAdapter/): FileView adapter for accessing JSON files. Exposes JSON file as QML properties (primitives, sub-object adapters, var types, lists). Extends FileViewAdapter.
- [Process](https://quickshell.org/docs/v0.3.1/types/Quickshell.Io/Process/): Child process. Properties: `stdinEnabled`, `command`, `stdout` (DataStreamParser), `environment`, `processId` (readonly), `workingDirectory`, `clearEnvironment`, `running`, `stderr`. Functions: `exec(context)`, `signal(signal)`, `startDetached()`, `write(data)`. Signals: `exited(exitCode, exitStatus)`, `started()`.
- [Socket](https://quickshell.org/docs/v0.3.1/types/Quickshell.Io/Socket/): Unix socket connection. Extends DataStream. Properties: `path`, `connected`. Functions: `flush()`, `write(data)`. Signals: `error(error)`.
- [SocketServer](https://quickshell.org/docs/v0.3.1/types/Quickshell.Io/SocketServer/): Unix socket server. Properties: `path`, `handler` (Component), `active`.
- [SplitParser](https://quickshell.org/docs/v0.3.1/types/Quickshell.Io/SplitParser/): DataStreamParser for delimited data streams. Properties: `splitMarker` (delimiter, defaults to `\n`).
- [StdioCollector](https://quickshell.org/docs/v0.3.1/types/Quickshell.Io/StdioCollector/): DataStreamParser that collects all output into a buffer. Properties: `data` (ArrayBuffer), `text` (string), `waitForEnd`. Signals: `streamFinished()`.

## Quickshell.Networking

Network API module. Exposes Network management APIs provided by NetworkManager DBus interface.

- [ConnectionFailReason](https://quickshell.org/docs/v0.3.1/types/Quickshell.Networking/ConnectionFailReason/): Enum for connection failure reasons. Variants: `WifiNetworkLost`, `Unknown`, `WifiClientDisconnected`, `NoSecrets`, `WifiClientFailed`, `WifiAuthTimeout`.
- [ConnectionState](https://quickshell.org/docs/v0.3.1/types/Quickshell.Networking/ConnectionState/): Enum for connection state of a device or network. Variants: `Connecting`, `Connected`, `Unknown`, `Disconnecting`, `Disconnected`.
- [DeviceType](https://quickshell.org/docs/v0.3.1/types/Quickshell.Networking/DeviceType/): Enum for type of a NetworkDevice. Variants: `Wifi`, `Wired`, `None`.
- [NMSettings](https://quickshell.org/docs/v0.3.1/types/Quickshell.Networking/NMSettings/): Uncreatable NetworkManager connection settings profile. Properties: `uuid`, `id`. Functions: `clearSecrets()`, `forget()`, `read()`, `write(settings)`. Signals: `settingsChanged(settings)`, `loaded()`.
- [Network](https://quickshell.org/docs/v0.3.1/types/Quickshell.Networking/Network/): Uncreatable network. Properties: `known`, `nmSettings`, `state`, `connected`, `device`, `stateChanging`, `name`. Functions: `connect()`, `connectWithSettings(settings)`, `disconnect()`, `forget()`. Signals: `connectionFailed(reason)`.
- [NetworkBackendType](https://quickshell.org/docs/v0.3.1/types/Quickshell.Networking/NetworkBackendType/): Enum for backend supplying the Network service. Variants: `NetworkManager`, `None`.
- [NetworkConnectivity](https://quickshell.org/docs/v0.3.1/types/Quickshell.Networking/NetworkConnectivity/): Enum for degree to which the host can reach the internet. Variants: `Portal` (captive portal), `Limited`, `Unknown`, `None`, `Full`.
- [NetworkDevice](https://quickshell.org/docs/v0.3.1/types/Quickshell.Networking/NetworkDevice/): Uncreatable network device. Properties: `autoconnect`, `name`, `address`, `networks` (ObjectModel), `state`, `type`, `connected`. Functions: `disconnect()`.
- [Networking](https://quickshell.org/docs/v0.3.1/types/Quickshell.Networking/Networking/): Singleton interface to network backend. Properties: `connectivity`, `devices` (ObjectModel of NetworkDevice), `wifiHardwareEnabled`, `wifiEnabled`, `backend`, `connectivityCheckEnabled`, `canCheckConnectivity`. Functions: `checkConnectivity()`.
- [WifiDevice](https://quickshell.org/docs/v0.3.1/types/Quickshell.Networking/WifiDevice/): WiFi variant of NetworkDevice. Properties: `scannerEnabled`, `mode` (WifiDeviceMode).
- [WifiDeviceMode](https://quickshell.org/docs/v0.3.1/types/Quickshell.Networking/WifiDeviceMode/): Enum for 802.11 mode of a WifiDevice. Variants: `AccessPoint`, `Station`, `AdHoc`, `Mesh`, `Unknown`.
- [WifiNetwork](https://quickshell.org/docs/v0.3.1/types/Quickshell.Networking/WifiNetwork/): WiFi subtype of Network. Properties: `security` (WifiSecurityType), `signalStrength`. Functions: `connectWithPsk(psk)`.
- [WifiSecurityType](https://quickshell.org/docs/v0.3.1/types/Quickshell.Networking/WifiSecurityType/): Enum for security type of a WifiNetwork. Variants: `WpaPsk`, `Wpa3SuiteB192`, `StaticWep`, `Sae`, `Wpa2Psk`, `Unknown`, `Owe`, `Open`, `DynamicWep`, `WpaEap`, `Wpa2Eap`, `Leap`.
- [WiredDevice](https://quickshell.org/docs/v0.3.1/types/Quickshell.Networking/WiredDevice/): Wired variant of NetworkDevice. Properties: `hasLink`, `linkSpeed`, `network`.

## Quickshell.Services.Greetd

Greetd integration.

- [Greetd](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Greetd/Greetd/): Singleton providing access to a running greetd instance. Properties: `state` (GreetdState), `user`, `available`. Functions: `cancelSession()`, `createSession(user)`, `launch(command)`, `launch(command, environment)`, `launch(command, environment, quit)`, `respond(response)`. Signals: `authFailure(message)`, `authMessage(message, error, responseRequired, echoResponse)`, `readyToLaunch()`, `error(error)`, `launched()`.
- [GreetdState](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Greetd/GreetdState/): Enum for state of the Greetd connection. Variants: `Inactive`, `Authenticating`, `ReadyToLaunch`, `Launching`, `Launched`.

## Quickshell.Services.Mpris

Mpris Service.

- [Mpris](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Mpris/Mpris/): Singleton providing access to all connected MPRIS players. Properties: `players` (ObjectModel of MprisPlayer).
- [MprisLoopState](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Mpris/MprisLoopState/): Enum for loop state of an MprisPlayer. Variants: `None`, `Track`, `Playlist`.
- [MprisPlaybackState](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Mpris/MprisPlaybackState/): Enum for playback state of an MprisPlayer. Variants: `Stopped`, `Paused`, `Playing`.
- [MprisPlayer](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Mpris/MprisPlayer/): Uncreatable media player exposed over MPRIS. Properties: `canSetFullscreen`, `canSeek`, `fullscreen`, `volumeSupported`, `trackAlbum`, `identity`, `loopState`, `maxRate`, `supportedUriSchemes`, `trackTitle`, `playbackState`, `trackArtUrl`, `canGoPrevious`, `desktopEntry`, `dbusName`, `loopSupported`, `shuffle`, `trackAlbumArtist`, `uniqueId`, `canGoNext`, `canRaise`, `isPlaying`, `trackArtist`, `canTogglePlaying`, `minRate`, `volume`, `canControl`, `length`, `positionSupported`, `position`, `canPlay`, `canPause`, `canQuit`, `lengthSupported`, `shuffleSupported`, `rate`, `supportedMimeTypes`. Functions: `next()`, `openUri(uri)`, `pause()`, `play()`, `previous()`, `quit()`, `raise()`, `seek(offset)`, `stop()`, `togglePlaying()`. Signals: `postTrackChanged()`, `trackChanged()`.

## Quickshell.Services.Notifications

Types for implementing a notification daemon.

- [Notification](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Notifications/Notification/): Uncreatable notification emitted by a NotificationServer. Retainable. Properties: `inlineReplyPlaceholder`, `body`, `lastGeneration`, `appName`, `image`, `tracked`, `expireTimeout`, `resident`, `id`, `actions`, `urgency`, `appIcon`, `desktopEntry`, `hints`, `summary`, `transient`, `hasInlineReply`, `hasActionIcons`. Functions: `dismiss()`, `expire()`, `sendInlineReply(replyText)`. Signals: `closed(reason)`.
- [NotificationAction](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Notifications/NotificationAction/): Uncreatable action associated with a Notification. Properties: `text`, `identifier`. Functions: `invoke()`.
- [NotificationCloseReason](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Notifications/NotificationCloseReason/): Enum for reason a Notification was closed. Variants: `Dismissed`, `Expired`, `CloseRequested`.
- [NotificationServer](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Notifications/NotificationServer/): Desktop Notifications Server implementation. Properties: `actionsSupported`, `trackedNotifications` (ObjectModel), `bodySupported`, `bodyHyperlinksSupported`, `keepOnReload`, `bodyImagesSupported`, `actionIconsSupported`, `extraHints`, `imageSupported`, `persistenceSupported`, `bodyMarkupSupported`, `inlineReplySupported`. Signals: `notification(notification)`.
- [NotificationUrgency](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Notifications/NotificationUrgency/): Enum for urgency level of a Notification. Variants: `Critical`, `Low`, `Normal`.

## Quickshell.Services.Pam

Pam authentication.

- [PamContext](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Pam/PamContext/): Connection to pam. Properties: `user`, `active`, `message` (readonly), `config`, `configDirectory`, `messageIsError` (readonly), `responseVisible` (readonly), `responseRequired` (readonly). Functions: `abort()`, `respond(response)`, `start()`. Signals: `completed(result)`, `error(error)`, `pamMessage()`.
- [PamResult](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Pam/PamResult/): Enum for Pam authentication result. Variants: `Error`, `MaxTries`, `Success`, `Failed`.
- [PamError](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Pam/PamError/): Enum for Pam errors. Variants: `InternalError`, `StartFailed`, `TryAuthFailed`.

## Quickshell.Services.Pipewire

Pipewire API.

- [Pipewire](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Pipewire/Pipewire/): Singleton containing links to all pipewire objects. Properties: `defaultAudioSource`, `preferredDefaultAudioSink`, `nodes` (ObjectModel of PwNode), `linkGroups` (ObjectModel of PwLinkGroup), `defaultAudioSink`, `preferredDefaultAudioSource`, `links` (ObjectModel of PwLink), `ready`.
- [PwAudioChannel](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Pipewire/PwAudioChannel/): Enum for audio channel of a pipewire node. Variants include: `Mono`, `FrontLeft`, `FrontRight`, `FrontCenter`, `RearLeft`, `RearRight`, `LowFrequencyEffects`, `TopFrontLeft`, `TopFrontRight`, `SideLeft`, `SideRight`, and many more surround sound channels.
- [PwLink](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Pipewire/PwLink/): Uncreatable connection between pipewire nodes (one per channel). Properties: `source` (PwNode), `state` (PwLinkState), `target` (PwNode), `id`.
- [PwLinkGroup](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Pipewire/PwLinkGroup/): Uncreatable group of connections between pipewire nodes (one per source->target pair). Properties: `source` (PwNode), `state` (PwLinkState), `target` (PwNode).
- [PwLinkState](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Pipewire/PwLinkState/): Enum for state of a pipewire link. Variants: `Init`, `Negotiating`, `Allocating`, `Paused`, `Active`, `Unlinked`, `Error`.
- [PwNode](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Pipewire/PwNode/): Uncreatable node in the pipewire connection graph. Properties: `properties`, `id`, `isStream`, `description`, `isSink`, `nickname`, `name`, `audio` (PwNodeAudio), `ready`, `type`.
- [PwNodeAudio](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Pipewire/PwNodeAudio/): Uncreatable audio specific properties of pipewire nodes. Properties: `volume`, `channels` (list of PwAudioChannel), `muted`, `volumes` (list of real).
- [PwNodeLinkTracker](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Pipewire/PwNodeLinkTracker/): Tracks non-monitor link connections to a given node. Properties: `linkGroups` (list of PwLinkGroup), `node`.
- [PwNodePeakMonitor](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Pipewire/PwNodePeakMonitor/): Monitors peak levels of an audio node. Properties: `enabled`, `peak`, `channels` (list of PwAudioChannel), `node`, `peaks` (list of real).
- [PwNodeType](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Pipewire/PwNodeType/): Singleton for filtering pipewire node types (audio, video, sink, source, stream). Use bitwise comparisons.
- [PwObjectTracker](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Pipewire/PwObjectTracker/): Binds pipewire objects. Properties: `objects` (list of QtObject).

## Quickshell.Services.Polkit

Polkit Agent.

- [PolkitAgent](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Polkit/PolkitAgent/): Polkit agent implementation. Properties: `isRegistered` (readonly), `flow` (AuthFlow), `path`, `isActive` (readonly).
- [AuthFlow](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.Polkit/AuthFlow/): Uncreatable authentication flow. Properties: `responseVisible`, `cookie`, `actionId`, `selectedIdentity`, `inputPrompt`, `failed`, `message`, `isCancelled`, `supplementaryIsError`, `isCompleted`, `identities`, `isResponseRequired`, `iconName`, `supplementaryMessage`, `isSuccessful`. Functions: `cancelAuthenticationRequest()`, `submit(value)`.

## Quickshell.Services.SystemTray

Types for implementing a system tray.

- [Category](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.SystemTray/Category/): Enum for category of a StatusNotifierItem. Variants: `SystemServices`, `Hardware`, `ApplicationStatus`, `Communications`.
- [Status](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.SystemTray/Status/): Enum for status of a StatusNotifierItem. Variants: `Passive`, `Active`, `NeedsAttention`.
- [SystemTray](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.SystemTray/SystemTray/): Singleton that tracks system tray contents. Properties: `items` (ObjectModel of SystemTrayItem).
- [SystemTrayItem](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.SystemTray/SystemTrayItem/): Uncreatable system tray item. Properties: `icon`, `hasMenu`, `status` (Status), `id`, `onlyMenu`, `tooltipDescription`, `tooltipTitle`, `category` (Category). Functions: `activate()`, `display(parentWindow, relativeX, relativeY)`, `scroll(delta, horizontal)`, `secondaryActivate()`. Signals: `ready()`.

## Quickshell.Services.UPower

UPower Service.

- [PerformanceDegradationReason](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.UPower/PerformanceDegradationReason/): Enum for reason for performance degradation. Variants: `None`, `LapDetected`, `HighTemperature`.
- [PowerProfile](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.UPower/PowerProfile/): Enum for power profile. Variants: `Balanced` (default), `Performance` (maximize performance), `PowerSaver` (limit performance to save power).
- [PowerProfiles](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.UPower/PowerProfiles/): Singleton interface to UPower power profiles daemon. Properties: `degradationReason` (PerformanceDegradationReason), `hasPerformanceProfile`, `holds` (list of powerProfileHold objects with `profile`, `applicationId`, `reason`).
- [UPower](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.UPower/UPower/): Singleton interface to UPower daemon. Properties: `displayDevice` (UPowerDevice), `devices` (ObjectModel of UPowerDevice), `onBattery`.
- [UPowerDevice](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.UPower/UPowerDevice/): Uncreatable device exposed through UPower. Properties: `energyCapacity`, `timeToEmpty`, `ready`, `timeToFull`, `powerSupply`, `isPresent`, `state` (UPowerDeviceState), `type` (UPowerDeviceType), `iconName`, `model`, `energy`, `changeRate`, `percentage`, `nativePath`, `healthSupported`, `healthPercentage`, `isLaptopBattery`.
- [UPowerDeviceState](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.UPower/UPowerDeviceState/): Enum for power state of a UPower device. Variants: `Unknown`, `PendingCharge`, `Charging`, `Discharging`, `PendingDischarge`, `FullyCharged`, `Empty`.
- [UPowerDeviceType](https://quickshell.org/docs/v0.3.1/types/Quickshell.Services.UPower/UPowerDeviceType/): Enum for type of a UPower device. Variants: `Unknown`, `Battery`, `LinePower`, `Mouse`, `Keyboard`, `Touchpad`, `Headset`, `Headphones`, `Speaker`, `Speakers`, `Camera`, `Video`, `Monitor`, `Printer`, `Scanner`, `UPS`, `Phone`, `Pda`, `Tablet`, `Wearable`, `GamingInput`, `Pen`, `RemoteControl`, `BluetoothGeneric`, `Modem`, `Network`, `MediaPlayer`, `OtherAudio`, `Toy`, `Computer`, `LaptopBattery`.

## Quickshell.Wayland

Wayland specific Quickshell types.

- [BackgroundEffect](https://quickshell.org/docs/v0.3.1/types/Quickshell.Wayland/BackgroundEffect/): Uncreatable attached object applying background blur behind a QsWindow using ext-background-effect-v1 protocol. Properties: `blurRegion` (Region).
- [IdleInhibitor](https://quickshell.org/docs/v0.3.1/types/Quickshell.Wayland/IdleInhibitor/): Prevents a wayland session from idling. Properties: `window`, `enabled`.
- [IdleMonitor](https://quickshell.org/docs/v0.3.1/types/Quickshell.Wayland/IdleMonitor/): Notifies when a wayland session is marked idle. Properties: `isIdle` (readonly), `timeout`, `respectInhibitors`, `enabled`.
- [ScreencopyView](https://quickshell.org/docs/v0.3.1/types/Quickshell.Wayland/ScreencopyView/): Displays live video streams or captured frames from valid capture sources (ShellScreen, Toplevel). Properties: `sourceSize`, `captureSource`, `live`, `hasContent`, `paintCursor`, `constraintSize`. Functions: `captureFrame()`. Signals: `stopped()`.
- [ShortcutInhibitor](https://quickshell.org/docs/v0.3.1/types/Quickshell.Wayland/ShortcutInhibitor/): Prevents compositor keyboard shortcuts from being triggered. Properties: `active`, `enabled`, `window`. Signals: `cancelled()`.
- [Toplevel](https://quickshell.org/docs/v0.3.1/types/Quickshell.Wayland/Toplevel/): Uncreatable window from another application. Properties: `activated`, `screens`, `appId`, `fullscreen`, `minimized`, `parent`, `maximized`. Functions: `activate()`, `close()`, `fullscreenOn(screen)`, `setRectangle(window, rect)`, `unsetRectangle()`. Signals: `closed()`.
- [ToplevelManager](https://quickshell.org/docs/v0.3.1/types/Quickshell.Wayland/ToplevelManager/): Singleton exposing list of windows from other applications as Toplevels. Properties: `toplevels` (ObjectModel), `activeToplevel`.
- [WlSessionLock](https://quickshell.org/docs/v0.3.1/types/Quickshell.Wayland/WlSessionLock/): Wayland session lock using ext_session_lock_v1 protocol. Properties: `surface` (Component), `secure` (readonly), `locked`.
- [WlSessionLockSurface](https://quickshell.org/docs/v0.3.1/types/Quickshell.Wayland/WlSessionLockSurface/): Surface to display with a WlSessionLock. Properties: `height`, `color`, `data`, `screen`, `visible`, `contentItem`, `width`.
- [WlrKeyboardFocus](https://quickshell.org/docs/v0.3.1/types/Quickshell.Wayland/WlrKeyboardFocus/): WlrLayershell keyboard focus mode. Variants: `OnDemand`, `None`, `Exclusive`.
- [WlrLayer](https://quickshell.org/docs/v0.3.1/types/Quickshell.Wayland/WlrLayer/): WlrLayershell layer. Variants: `Background`, `Bottom`, `Top`, `Overlay`.
- [WlrLayershell](https://quickshell.org/docs/v0.3.1/types/Quickshell.Wayland/WlrLayershell/): Wlroots layershell window (extends PanelWindow). Attached object for PanelWindow. Properties: `namespace`, `layer` (WlrLayer), `keyboardFocus` (WlrKeyboardFocus).

## Quickshell.Widgets

Bundled widgets.

- [ClippingRectangle](https://quickshell.org/docs/v0.3.1/types/Quickshell.Widgets/ClippingRectangle/): Rectangle capable of clipping content inside its border (requires Qt 6.7+). Properties: `color`, `children`, `contentInsideBorder`, `bottomLeftRadius`, `topLeftRadius`, `border`, `contentItem`, `data`, `antialiasing`, `bottomRightRadius`, `radius`, `topRightRadius`, `contentUnderBorder`.
- [ClippingWrapperRectangle](https://quickshell.org/docs/v0.3.1/types/Quickshell.Widgets/ClippingWrapperRectangle/): ClippingRectangle that handles sizes and positioning for a single visual child. Properties: `topMargin`, `rightMargin`, `implicitWidth`, `extraMargin`, `child`, `bottomMargin`, `resizeChild`, `leftMargin`, `implicitHeight`, `margin`.
- [IconImage](https://quickshell.org/docs/v0.3.1/types/Quickshell.Widgets/IconImage/): Image component for displaying widget/icon style images (assumes 1:1 aspect ratio). Properties: `mipmap`, `actualSize`, `asynchronous`, `status`, `implicitSize`, `backer`, `source`.
- [MarginWrapperManager](https://quickshell.org/docs/v0.3.1/types/Quickshell.Widgets/MarginWrapperManager/): Helper object for applying sizes and margins to a single child item (extends WrapperManager). Properties: `implicitHeight`, `bottomMargin`, `resizeChild`, `extraMargin`, `leftMargin`, `rightMargin`, `margin`, `topMargin`, `implicitWidth`.
- [WrapperItem](https://quickshell.org/docs/v0.3.1/types/Quickshell.Widgets/WrapperItem/): Item that handles sizes and positioning for a single visual child. Properties: `rightMargin`, `topMargin`, `implicitHeight`, `extraMargin`, `implicitWidth`, `leftMargin`, `margin`, `child`, `resizeChild`, `bottomMargin`.
- [WrapperManager](https://quickshell.org/docs/v0.3.1/types/Quickshell.Widgets/WrapperManager/): Helper object for creating components with a single visual child. Determines which child of an Item should be its visual child.
- [WrapperMouseArea](https://quickshell.org/docs/v0.3.1/types/Quickshell.Widgets/WrapperMouseArea/): MouseArea wrapper item (MarginWrapperManager based). Properties: `leftMargin`, `rightMargin`, `resizeChild`, `margin`, `topMargin`, `child`, `implicitHeight`, `bottomMargin`, `implicitWidth`, `extraMargin`.
- [WrapperRectangle](https://quickshell.org/docs/v0.3.1/types/Quickshell.Widgets/WrapperRectangle/): Rectangle that handles sizes and positioning for a single visual child. Properties: `implicitWidth`, `leftMargin`, `bottomMargin`, `implicitHeight`, `margin`, `topMargin`, `contentInsideBorder`, `resizeChild`, `rightMargin`, `extraMargin`, `sets`, `child`.

## Quickshell.WindowManager

Window manager interface.

- [ScreenProjection](https://quickshell.org/docs/v0.3.1/types/Quickshell.WindowManager/ScreenProjection/): Uncreatable WindowsetProjection covering one specific screen. Aggregates all windowsets across all projections covering a specific screen. Use `WindowManager.screenProjection()` to get one.
- [WindowManager](https://quickshell.org/docs/v0.3.1/types/Quickshell.WindowManager/WindowManager/): Singleton exposing window management interfaces. Properties: `windowsetProjections`, `windowsets`. Functions: `screenProjection(screen)` → ScreenProjection.
- [Windowset](https://quickshell.org/docs/v0.3.1/types/Quickshell.WindowManager/Windowset/): Uncreatable group of windows (workspace or tag). Properties: `projection` (WindowsetProjection), `canSetProjection`, `canActivate`, `name`, `canRemove`, `id`, `shouldDisplay`, `urgent`, `active`, `canDeactivate`, `coordinates`. Functions: `activate()`, `deactivate()`, `remove()`, `setProjection(projection)`.
- [WindowsetProjection](https://quickshell.org/docs/v0.3.1/types/Quickshell.WindowManager/WindowsetProjection/): Uncreatable space occupiable by Windowsets. Represents a space that can be occupied by one or more Windowsets. Properties: `screens`, `windowsets`.
