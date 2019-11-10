### About
<!--
to disable Ctrl+Q shortcut in Firefox on Linux

browser.sessionstore.warnOnQuit=true
browser.warnOnQuit=true

-->

The file is intended to be a descriptive note on setting up [Firefox][ff]. It is here for only me to help to go through all the precious settings (and resources) I am aware of.

[ff]: https://www.mozilla.org/en-US/firefox/

### User.js File

Read about [`user.js`][userjs].

The file has to be placed in the [profile directory][profile_directory], which is in GNU/Linux looks like this: `$HOME/.mozilla/firefox/<profile>/`. The exact full path can be found in `about:profiles` page.

[userjs]: http://kb.mozillazine.org/User.js_file
[profile_directory]: http://kb.mozillazine.org/Profile_folder_-_Firefox

### Useful Links

1.  [Детальная настройка браузера Firefox][1_orig] ([archived][1_arch])

    > Вот уже 2 года, как я рекомендую всем моим знакомым использовать Firefox, как браузер для повседневного серфинга в интернете. Я люблю этот браузер за его гибкость в настройке, скорость и заботу о приватности. Много раз на форумах меня спрашивали про какие-то отдельные случаи по настройке, поэтому я решил написать статью с подробным описанием настроек, как шпаргалку для себя и чтобы делится ею, в случае новых вопросов.

    A good entry point for beginners. It walks through GUI settings and `about:*` pages. Then describes some handy options to make FF faster and secure. I took some of the options and placed them in my `user.js`.

[1_orig]: https://habr.com/en/post/435876/
[1_arch]: https://web.archive.org/web/20190114071322/https://habr.com/post/435876/

2.  [Big Data resistance 1 или неуловимый Джо. Интернет анонимность, антидетект, антитрекинг для анти-вас и анти-нас][2_orig] ([archived][2_arch])

    > Прочитал за последнее время ряд статей, в том числе на Хабре, по цифровым отпечаткам браузеров и слежке за пользователями в Интернете. Например, статья Анонимная идентификация браузеров и Ловушка в интернете журнал Forbes, раздел «технологии» — «Big Data». А может я не хочу, чтоб меня учитывали! Только, боюсь, ирония в том, что это тоже отпечаток, да, к тому же, видимо, и основная причина появления отпечатков. ИМХО, способ только один. Применительно к Firefox — если все лисицы хором и каждая в отдельности начнут тявкать, что они обыкновенные стандартные лисицы, а не тор, не хром и не макось.

    A poorly written but informative series of articles (see next in the list) about settings and add-ons which help in hardening FF. The article introduces with the following topics:

    * *Google and Yandex search link fix* and *Clean Links* add-ons
    * *First Party Isolation* feature
    * *Multi-Account Containers* to prevent from Evercookie tracking
    * *Cookies-AutoDelete* and its better alternative - *Cookiebro*
    * Defeating ETag with *Chameleon*
    * Block canvas tracking with *CanvasBlocker*
    * *Lightbeam* add-on to visualize relationships between sites a user visits.

[2_orig]: https://habr.com/en/post/424559/
[2_arch]: https://webcache.googleusercontent.com/search?q=cache%3Ahttps%3A%2F%2Fhabr.com%2Fen%2Fpost%2F424559%2F

3.  [Epic fail resistance 1 или Лисец подкрался незаметно. Тестирование анонимности и безопасности + VPN для пользователя][3_orig]] ([archived][3_arch])

    > В продолжение темы Big Data resistance 1. Прочитав комментарии к статье от dartraiden и YourChief, задумался на тему, а впрямь ли все хорошо и достаточно ли тестов анонимности и безопасности на 2ip и Whoer или раз все хорошо, значит что-то не заметил. К тому же, ряд проблем находил по интернету или сталкивался с ними сам в момент написания статьи.

    The article is a continuation of the previous one. Its main goal is to test the described settings with various approaches and to discuss some flaws in the provided track blocking solutions. I recommend looking at privacy testing sites as they are helpful to set up all the options and add-ons properly.

[3_orig]: https://habr.com/ru/post/426009/
[3_arch]: https://webcache.googleusercontent.com/search?q=cache%3Ahttps%3A%2F%2Fhabr.com%2Fen%2Fpost%2F426009%2F

4.  [Firefox Privacy – The Complete How-To Guide][4_orig] ([archived][4_arch])

    > Mozilla Firefox is arguably the best browser available that combines strong privacy protection features, good security, active development, and regular updates. The newest version of Firefox is fast, light-weight, and packed full of great settings to protect your privacy.

    Good reading. It is comprehensive and easy to read as it guides through tough and complex theme and keeps everything well explained. I also found useful a related article - [Browser Fingerprinting][fingerprinting] ([archived][fingerprinting_arch]). The latter gives explicit details about one of the topics being discussed in the "Firefox Privacy". All those "safe browsing” preferences described in the article are reflected in my `user.js`.

    Moreover, "Firefox Privacy" recommends the following add-ons:

    * *uBlock Origin* - must have
    * *HTTPs Everywhere* - forces Firefox to use the only HTTPs
    * *Decentraleyes* - protects against tracking via 3rd-party CDNs
    * *Privacy Badger* - a good tool against spying ads and trackers

[4_orig]: https://restoreprivacy.com/firefox-privacy/
[4_arch]: https://web.archive.org/web/20190110234916/https://restoreprivacy.com/firefox-privacy/
[fingerprinting]: https://restoreprivacy.com/browser-fingerprinting/
[fingerprinting_arch]: https://web.archive.org/web/20190103024938/https://restoreprivacy.com/browser-fingerprinting/

### Extensions

---

##### [CanvasBlocker][canvasblocker]

[GitHub][canvasblocker_hp]

The add-on allows being a unique web user per each domain. It's able to
fake a whole bunch of JavaScript APIs which are used to fingerprint your
browser. As a result, the browser *is* unique, but only per domain and
during your browsing session, and nothing is broken. All nuances are
completely customizable. The cool thing is the configuration is not
hard, but for some reason, my favorite option for enabling a persistent
mode of faking the API is under "Expert mode". I agree with the author
of [the article][3_orig] that changing fingerprinting on the fly is not
a good idea (the non-persistent mode - the default).

[canvasblocker]: https://addons.mozilla.org/en-US/firefox/addon/canvasblocker/
[canvasblocker_hp]: https://github.com/kkapsner/CanvasBlocker

---

##### [Chameleon][chameleon]

[GitHub][chameleon_hp]

One of the add-ons which makes you wonder how on earth is this completely
free? The main feature of the add-on: set up a clever strategy for changing
User-Agent of your browser. It can fake system time, handle issues with
WebRTC, give a list of suggestions of features you may want to change via
about:config, spoof headers and *more*.

[chameleon]: https://addons.mozilla.org/en-US/firefox/addon/chameleon-ext/
[chameleon_hp]: https://github.com/sereneblue/chameleon

---

##### [Cookiebro][cookiebro]

[Reddit discussion][cookiebro_hp]

A featureful cookies manager that Firefox lacks out of the box. This is because the add-on can be configured to clear undesired cookies automatically at a specified rate (not just on startup of the browser). Its main advantage over *Cookies-AutoDelete* - it supports First Party Isolation feature. There is a white list of safe sites and it is possible to blacklist some. Unfortunately, it can't purge local storage, so either just ignore nonempty records with zero cookies, or configure Firefox itself to remove anything not whitelisted on startup.

[cookiebro]: https://addons.mozilla.org/en-US/firefox/addon/cookiebro/
[cookiebro_hp]: https://www.reddit.com/r/firefox/comments/7snq3l/cookiebro_cookie_manager_webextension_released/

---

##### [Decentraleyes](https://addons.mozilla.org/en-US/firefox/addon/decentraleyes/)

[Homepage](https://decentraleyes.org/)

The add-on tries to avoid querying common files from large CDNs. It doesn't require any configuration and doesn't break
anything but it helps to minimize tracking.

---

##### [Google search link fix](https://addons.mozilla.org/en-US/firefox/addon/google-search-link-fix/)

[GitHub](https://github.com/palant/searchlinkfix)

Google's search results contain tracking links that tell to the engine where a user goes (on which search result they
click). The add-on cuts all unwanted stuff from a link so a user can copy or or open it.

---

##### [HTTPS Everywhere](https://addons.mozilla.org/en-US/firefox/addon/https-everywhere/)

[Homepage](https://www.eff.org/https-everywhere)

The extension blocks unencrypted content for safer browsing. EFF delivers :)

---

##### [Privacy Badger](https://addons.mozilla.org/en-US/firefox/addon/privacy-badger17/)

[Homepage](https://www.eff.org/privacybadger)

Yet another easy to use extension from EEF. It blocks some trackers without breaking pages and allows a user to block some trackers manually for all sites.

---

##### [Simple Translate](https://addons.mozilla.org/en-US/firefox/addon/simple-translate/)

[GitHub](https://github.com/sienori/simple-translate)

Set up the add-on (piece of cake). Select text and press on translate buble. Read the translation. That's it.

---

##### [uBlock Origin](https://addons.mozilla.org/en-US/firefox/addon/ublock-origin/)

It is the 5th of May. The add-on has **4,816,879** users.

---

##### [Firefox Multi-Account Containers](https://addons.mozilla.org/en-US/firefox/addon/multi-account-containers/)

[GitHub](https://github.com/mozilla/multi-account-containers/#readme)

Heavy artillery for privacy. It helps to isolate sites by grouping them into containers by category such as "work" or
"banking".

---

##### [Fixed Zoom](https://addons.mozilla.org/en-US/firefox/addon/fixed-zoom/)

[GitHub](https://github.com/Enchufadoo/fixedzoom)

An extension that changes zoom behavior to mimic Google Chrome. Why it is not done by default?.. I prefer to set 125-133% zoom for all pages and manually change this for a handful of sites. The add-on lets me do that.

---

##### [Markdown Viewer Webext](https://addons.mozilla.org/en-US/firefox/addon/markdown-viewer-webext/)

[GitHub](https://github.com/KeithLRobertson/markdown-viewer)

If .md file is not written in plain ASCII, UTF-8 has to be enabled in order to display all characters correctly: go to `about:config` and set `intl.charset.fallback.utf8_for_file` to true. See [this](https://github.com/KeithLRobertson/markdown-viewer#unicode-characters).

Firefox tries to open a document stored locally in an external viewer or download the file even if it has already been downloaded. The [solution](https://github.com/KeithLRobertson/markdown-viewer/issues/2#issuecomment-321940542) is in defining a new MIME type:

```sh
mkdir -p ~/.local/share/mime/packages/
cat > ~/.local/share/mime/packages/text-markdown.xml << "END"
<?xml version="1.0"?>
<mime-info xmlns='http://www.freedesktop.org/standards/shared-mime-info'>
  <mime-type type="text/plain">
    <glob pattern="*.md"/>
    <glob pattern="*.mkd"/>
    <glob pattern="*.markdown"/>
  </mime-type>
</mime-info>
END
update-mime-database ~/.local/share/mime
```

---

##### [FeedBro](https://addons.mozilla.org/en-US/firefox/addon/feedbroreader/)

[Homepage](https://nodetics.com/feedbro)

When my YouTube account had been unexpectedly suspended with no good reason, I found the extension, gave it a try, and the overall experience was positive. For me, the add-on serves as a robust replacement for YouTube's "Feeds" page. It allows you not only keep up with all your favorite YouTube channels, but also separate them by a theme using folders, as well as follow other's site content.

A YouTube channel has two kinds of URLs:

1. `https://www.youtube.com/channel/`*CHAN_ID*
2. `https://www.youtube.com/user/`*CHAN_NAME*

Let's add [PewDiePie](https://www.youtube.com/channel/UC-lHJZR3Gqxm24_Vd_AJ5Yw)'s channel to the feed reader. All you need is to build *a special link* that can be used by any RSS reader.

For PewDiePie's channel, `CHAN_ID` is `UC-lHJZR3Gqxm24_Vd_AJ5Yw`, and `CHAN_NAME` - `PewDiePie`. You can see it by yourself when you look at the channels URL in an address bar of your browser:

* `https://www.youtube.com/channel/UC-lHJZR3Gqxm24_Vd_AJ5Yw`
* `https://www.youtube.com/user/PewDiePie`

Now, append one of the links below with either *CHAN_ID* or *CHAN_NAME* depending on what you have for a channel. Sometimes channels may not have a user-friendly name.

1. `https://www.youtube.com/feeds/videos.xml?channel_id=`*CHAN_ID*
2. `https://www.youtube.com/feeds/videos.xml?user=`*CHAN_NAME*

Hence, the resulting link for RSS reader would be either one of the following: `https://www.youtube.com/fees/videos.xml?channel_id=UC-lHJZR3Gqxm24_Vd_AJ5Yw` or `https://www.youtube.com/feeds/videos.xml?user=PewDiePie`.

Now, open FeedBro and click on the "Add a new feed" button, then enter the link above into the "Feed URL" field, and press the "Save" button.

### Dictionary

[Объединeнный словарь русской орфографии](https://addons.mozilla.org/en-US/firefox/addon/unified-russian-english-spell/)

Turn on spell checking and select dictionary for the Russian language.

### Themes

I use Dark theme and [*Firefox Color*][ff_color] extension on top of it.
The extension allows choosing a custom [color scheme][colorscheme] that
fits [Adapta-Nokto][adapta] theme I use.

There is an issue with invisible text inside input fiels. One solution is
to use the [add-on][fix_dark_theme].

[ff_color]: https://addons.mozilla.org/en-US/firefox/addon/firefox-color-prod/
[colorscheme]: https://color.firefox.com/?theme=XQAAAALUAAAAAAAAAABBKYhm849SCiazH1KEGccwS-xNVAVNrWV6_89xtxNWy3sM0X99YG7itotZ8sB9kkK0owJCyKXJNAryj9IJU_wtu72r-X3skC4prCeW-fnJweq-4xu9tLmeXj8UkSdZGnzwrWVCNr3bToa6Zufrkj2b7e0PqstuOnN1gdAzjKSHwEJvdQThz-ruhge78cW2PaG0mCwQPvE72cX8OQiA
[adapta]: https://github.com/adapta-project/adapta-gtk-theme
[fix_dark_theme]: https://addons.mozilla.org/en-US/firefox/addon/fix-dark-theme-input-boxes/

### Misc

Other useful add-ons for me:

* [Search by Image on Google](https://addons.mozilla.org/en-US/firefox/addon/search-by-image-on-google/)
* [Octotree](https://addons.mozilla.org/en-US/firefox/addon/octotree/)
* [Grammarly for Firefox](https://addons.mozilla.org/en-US/firefox/addon/grammarly-1/)
* [Dark Reader](https://addons.mozilla.org/en-US/firefox/addon/darkreader/)

Where to test:

* http://ip-check.info/
* https://browserprint.info/test
* https://audiofingerprint.openwpm.com/
* https://browserleaks.com/canvas
* https://browseraudit.com/test
* https://panopticlick.eff.org/

UI settings walk-through:

* General
    * Startup
        * [x] Restore previous session
            * [x] Warn you when quitting the browser
        * [ ] Always check if Firefox is your default browser
    * Tabs
        * [x] Ctrl+Tab cycles through tabs in recently used order
        * [x] Open links in tabs instead of new windows
        * [ ] When you open a link in a new tab, switch to it immediately
    * Fonts & Colors
        * Default font: (Nimbus Roman), size 16
    * Language
        * [x] Check your spelling as you type
    * Downloads
        * [x] Always ask you where to save files
    * Digital Rights Management (DRM) Content
        * [ ] Play DRM-controlled content
    * Keep Firefox up to date for the best performance, stability, and security.
        * [x] Automatically update search engines
    * Performance
        * [x] Use recommended performance settings
    * Browsing
        * [x] Use autoscrolling
        * [x] Use smooth scrolling
        * [ ] Always use the cursor keys to navigate within pages
        * [ ] Search for text when you start typing
        * [ ] Recommend extensions as you browse
* Home
    * New Windows and Tabs
        * Homepage and new windows: Firefox Home
        * New tabs: Firefox Home
    * Firefox Home Content
        * [x] Web Search
        * [x] Top Sites
        * [ ] Highlights
        * [x] Snippets
* Search
    * Search Bar
        * [x] Add search bar in toolbar
    * Default Search Engine
        * [x] Provide search suggestions
            * [x] Show search suggestions in address bar results
            * [x] Show search suggestions ahead of browsing history in address bar results
    * One-Click Search Engines
        [x] Google, [x] DuckDuckGo, [ ] Twitter, [x] Wikipedia
* Privacy and security
    * Content blocking (Custom, In all windows)
        * [x] Trackers (recommended list)
        * [x] Cookies (Third-party trackers)
        * Send websites a “Do Not Track” signal that you don’t want to be tracked
            * [ ] Always
    * Cookies and Site Data
        * [x] Block cookies and site data
        * Keep until: They expire
    * Logins & Passwords
        * [ ] Ask to save logins and passwords for websites
        * [ ] Use a master password
    * Forms & Autofill
        * [ ] Autofill addresses
    * History
        * Firefox will: Remember history
    * Address bar
        * [x] Browsing history
        * [x] Bookmarks
        * [x] Open tabs
    * Permissions
        * Notifications -> Settings... -> [x] Block new requests asking to allow notifications
        * [x] Block websites from automatically playing sound
        * [x] Block pop-up windows
        * [x] Warn you when websites try to install add-ons
        * [ ] Prevent accessibility services from accessing your browser
    * Firefox Data Collection and Use
        * [x] Allow Firefox to send technical and interaction data to Mozilla
            * [x] Allow Firefox to install and run studies
            * [ ] Allow Firefox to make personalized extension recommendations
        * [x] Allow Firefox to send backlogged crash reports on your behalf
    * Security
        * [ ] Block dangerous and deceptive content
            * [ ] Block dangerous downloads
            * [ ] Warn you about unwanted and uncommon software
    * Certificates
       * [x] Ask you every time
       * [x] Query OCSP responder servers to confirm the current validity of certificates
* Firefox Account
    * [x] Bookmarks
    * [x] History
    * [x] Open tabs
    * [ ] Logins
    * [x] Add-ons
    * [x] Preferences
