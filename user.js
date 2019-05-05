user_pref("browser.ping-centre.telemetry", false);

// Search settings
user_pref("browser.search.region", "US");
user_pref("browser.search.geoSpecificDefaults", false);
user_pref("browser.search.geoSpecificDefaults.url", "");
user_pref("browser.search.geoip.url", "");
user_pref("browser.search.hiddenOneOffs", "Bing,Amazon.com,Twitter");

// Tabs appearance settings
user_pref("browser.tabs.loadInBackground", false);
user_pref("browser.tabs.tabMinWidth", 76);
user_pref("browser.tabs.warnOnClose", true);

// Select the whole URL by clicking on it
user_pref("browser.urlbar.clickSelectsAll", true);

// Disable sensors
user_pref("device.sensors.enabled", false);
user_pref("device.sensors.motion.enabled", false);
user_pref("device.sensors.orientation.enabled", false);
user_pref("dom.battery.enabled", false);
user_pref("dom.w3c_touch_events.enabled", 0);

// Dark developer console
user_pref("devtools.theme", "dark");

// Turn off annoying notifications
user_pref("dom.push.enabled", false);
user_pref("permissions.default.desktop-notification", 2);
user_pref("permissions.default.geo", 2);

// Disable Pocket and set up extensions
user_pref("extensions.pocket.enabled", false);
user_pref("extensions.ui.dictionary.hidden", false);
user_pref("extensions.ui.locale.hidden", true);
user_pref("extensions.webextensions.remote", true);

// Turn off warning on visiting about:config
user_pref("general.warnOnAboutConfig", false);

// Use Webrender
user_pref("gfx.webrender.all", true);
user_pref("gfx.webrender.enabled", true);
//user_pref("gfx.webrender.all.qualified", true);
user_pref("gfx.webrender.highlight-painted-layers", false);
user_pref("layers.acceleration.force-enabled", true);

// Choose language on a site
user_pref("intl.accept_languages", "en-US,en,uk");
user_pref("intl.locale.requested", "en-US");

// Experimental support of av1
user_pref("media.av1.enabled", true);

// Disable prefetching
user_pref("network.dns.disablePrefetch", true);
user_pref("network.http.speculative-parallel-limit", 0);
user_pref("network.predictor.enabled", false);
user_pref("network.prefetch-next", false);
// Turn on ESNI
user_pref("network.security.esni.enabled", true);
// Enable TCP FastOpen
user_pref("network.tcp.tcp_fastopen_enable", true);

// UI dark themes
user_pref("widget.chrome.allow-gtk-dark-theme", true);
user_pref("widget.content.allow-gtk-dark-theme", true);
// user_pref("widget.content.gtk-theme-override", "Adwaita:light");

/*
Ping is a new attribute that can be added to links to send information 
to another resource.
Eg: <a href="https://ghacks.net/" ping="https://example.com/">This</a>
Disable:
*/
user_pref("browser.send_pings", false);
user_pref("browser.send_pings.max_per_link", 1);
user_pref("browser.send_pings.require_same_host", false);

// Disable GEO API
user_pref("geo.enabled", false);
user_pref("geo.wifi.uri", "");

// Let's break the browser
//user_pref("dom.storage.enabled", false);
user_pref("webgl.disabled", true);
user_pref("browser.display.use_document_fonts", 0);
user_pref("layout.css.visited_links_enabled", false);
user_pref("dom.gamepad.enabled", false);
user_pref("dom.enable_resource_timing", false);
user_pref("beacon.enabled", false);
user_pref("privacy.clearOnShutdown.offlineApps", true);

// Resist fingeprining - keep it on, don't want to look like a TOR browser
user_pref("privacy.resistFingerprinting", false);
// WebRTC - enable or not (I prefer to use Chameleon to restrict access to IPs)
user_pref("media.peerconnection.enabled", true);
// Use 1st party isolation
user_pref("privacy.firstparty.isolate", true);
