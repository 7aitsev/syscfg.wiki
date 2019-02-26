# Network

My notes on network configuration to make my life easier. I'm definitely missing something here, but it's better than nothing.

This is mostly based on the [Network Configuration][nc] page and other guides on ArchWiki.

[nc]: https://wiki.archlinux.org/index.php/Network_configuration

### WiFi Driver

On systems with kernel version <= 4.4.x my *Realtek RTL8732AU* wireless adapter works awful. The default driver is *rtl8xxxu* and it requires the latest firmware. That said, on Arch Linux, everything works great.

I used [*rtl8723au*][] on Slackware and my issues with rtl8xxxu probably were due to misconfiguration (e.g. I didn't know about firmwares, microcode for CPU and so on). To use the driver I needed to blacklist rtl8xxxu (and r8723au for some reason).

Further reading:

* [Network configuration: Device Driver](https://wiki.archlinux.org/index.php/Network_configuration#Device_driver)
* [Wireless Network Configuration](https://wiki.archlinux.org/index.php/Wireless_network_configuration)
* [How to spoof a MAC address](https://github.com/lwfinger/rtl8723au/issues/69)

[*rtl8723au*]: https://github.com/lwfinger/rtl8723au

### Network Interface Name

I added `net.ifnames=0` kernel option to use traditional interface names such as "eth\*" and "wlan\*". But I prefer to use "wifi" prefix for the WiFi adapter, so here is the udev rule:

```sh
# /etc/udev/rules.d/10-network.rules
# Note: a MAC address has to be written in lower case
SUBSYSTEM=="net", ACTION=="add", ATTR{address}=="xx:xx:xx:xx:xx:xx", NAME="wifi0"
# or use the rule below (it is a more general example)
# KERNEL=="wlan[0-9]*", SUBSYSTEM=="net", ACTION=="add", SUBSYSTEMS=="usb", ATTRS{idVendor}=="0bda", ATTRS{idProduct}=="1724", NAME="wifi0"
```

More on that:

* [Change interface name](https://wiki.archlinux.org/index.php/Network_configuration#Change_interface_name)
* [Revert to traditional interface names](https://wiki.archlinux.org/index.php/Network_configuration#Revert_to_traditional_interface_names)
* [Writing udev rules](http://www.reactivated.net/writing_udev_rules.html)

### Hostname, hosts & NSS

First of all, the `/etc/hostname` with `<MYHOSTNAME>` has to be created.

Now customize the `/etc/hosts` file as follows:

```
127.0.0.1 localhost
127.0.0.1 <MYHOSTNAME>.localhost <MYHOSTNAME>
::1       localhost ip6-localhost ip6-loopback
fe00::0   ip6-localnet
ff00::0   ip6-mcastprefix
ff02::1   ip6-allnodes
ff02::2   ip6-allrouters
ff02::3   ip6-allhosts
```

I don't have any problems with either 127.0.1.1 or 127.0.0.1 for FQDN. But the latter is widely used though the former is in every `hosts` file examples. In fact, it doesn't matter, because I'm using *nss-myhostname* plug-in (see below). For compatibility and for developing purposes I keep the file under `/etc/` anyway.

At this point, I need to configure `/etc/nsswitch.conf`. The thing is, I'm using `systemd-resoved` in stub mode (recommended) for domain names resolving. Arch Linux ships with the following configuration:

```
passwd: files mymachines systemd
group: files mymachines systemd
shadow: files

publickey: files

hosts: files mymachines myhostname resolve [!UNAVAIL=return] dns
networks: files

protocols: files
services: files
ethers: files
rpc: files

netgroup: files
```

The file above has *nss-resolve*, *nss-myhostname* and *nss-mymachines* plug-in modules for the NSS functionality. `dns` is used as a fallback if `resolve` fails. When considering those plug-ins it can be seen that `myhostname` completely replaces all needs for `/etc/hosts` (see `nss-myhostname(8)`) for basic network setup. So the `files` source could be removed, and `myhostname` - prepended at the beginning. There is a duplication of functionality between `resolve` and `myhostname`, but the latter shows the exact IP address if the machine is connected. So it's more useful as it shows not just loopback address for the hostname. And if `systemd-resolve` is shut down, `myhostname` still works. Note that if `resolve` fails, then the `dns` source will be used, i.e. `/etc/resolv.conf`. But in the stub mode `systemd-resolved` places in this file the `nameserver 127.0.0.53` line. That address is a local DNS stub listener that provides `systemd-resolved`.

Another little thing I found: if `/etc/hosts` is present, and there is an FQDN record that distinguishable from 127.0.0.1 (just to make things more obvious), then `resolve` plug-in will use the record and resolve this FQDN to the specified IP. For example, let's consider that `/etc/hosts` contains the following line only:

```
127.0.0.3 laptop.localhost laptop
```

Now, let's execute the command:

```
getent -s hosts:resolve ahosts laptop
127.0.0.3       STREAM laptop
127.0.0.3       DGRAM
127.0.0.3       RAW
```

It is now obvious that `resolve` does use the `/etc/hosts` for some reason.

UPD: turns out there is `ReadEtcHosts=` option in a configuration of `systemd-resolved`, and the option is enabled by default.

Commands:

* get IP from NSS (test its configuration): `getent ahosts <DOMAIN>`
* replace *hosts* database with only *myhostname* and perform the query:

    `getent -s hosts:myhostname localhost`

See also:

* [Resolve IP адресов в Linux: понятное и детальное описание](https://habr.com/ru/post/352300/)
* [7.2. General Network Configuration](http://www.linuxfromscratch.org/lfs/view/stable-systemd/chapter07/network.html)
* [Domain name resolution](https://wiki.archlinux.org/index.php/Domain_name_resolution)

### DNS Resolver

It's easy to configure `systemd-resolved`. There are four operation modes for the resolver. The recommended mode lies in using the system DNS stub file. To activate the mode, run

```sh
systemctl enable --now systemd-resolved.service && sleep 1
ln -sfv /run/systemd/resolve/stub-resolv.conf /etc/resolv.conf`
```

Unfortunately, the desired DNS servers can't be used persistently over multiple WiFi connections, because DHCP client overrides those settings every time. Probably my lack of knowledge is a cause. Anyway, there are solutions I come up with:

1. Use advanced DHCP client and configure it to ignore provided DNS over DHCP or to use hardcoded one.
2. Run `resolvectl dns wifi0 <DNS_SERVER>` after connecting to WiFi.
3. Set up network manager to use desired DNS servers.

The first method is not for me - I don't want to use additional software. DHCP is implemented almost everywhere, even in iwd (next section) it will be sooner or later ([source][ytiwd]). The second seems like some kind of a hack. The latest is not good either, but I don't know how to set DNS servers any better. In fact, if I would use `systemd-networked` as a network manager, it is possible to set everything just as I want. But I voted for *NetworkManager*...

Well, going forward, NetworkManager places connection profiles under `/etc/NetworkManager/system-connections/` (see `nm-settings(5)`). Each target profile has settings group called `ipv4`. Under that group, put the lines:

```
dns=1.0.0.1;1.1.1.1;208.67.222.222
ignore-auto-dns=true
```

Verify settings with `resolvectl status wifi0` after restarting of the services.

Finally, this is my `/etc/systemd/resolved.conf`:

```
[Resolve]
DNS=1.0.0.1 1.1.1.1
FallbackDNS=208.67.222.222
LLMNR=no
DNSSEC=yes
DNSOverTLS=opportunistic
Cache=yes
DNSStubListener=udp
```

Commands:

* show global settings: `resolvectl status`
* show per interface settings: `resolvectl status wifi0`
* show logs: `journalctl -u systemd-resolved.service -f`
* perform a DNS query: `resolvectl query <DOMAIN>`
* set DNS to a link: `resolvectl dns wifi0 <DNS_SERVER>`

More about the resolver:

* [systemd-resolved](https://wiki.archlinux.org/index.php/Systemd-resolved)
* `man systemd-resolved.service(8)`
* `man resolved.conf(5)`

[ytiwd]: https://www.youtube.com/watch?v=QIqT2obSPDk

### Network Manager

I chose [*NetworkManager*] for several reasons. The most significant of which are the following:

* it's a very common manager for most of the popular distros (more widely used => more support)
* it can work with USB modems out of the box
* it has nice GUI for a panel and a lot of many plug-ins, e.g. for OpenVPN
* it implemented an internal DHCP client
* it supports `systemd-resolved` and iwd (more on that later)

All configuration files are under `/etc/NetworkManager/conf.d/`. There are three options I configured from the start:

1.  Set default DNS resolver (`dns.conf`):

    ```
    [main]
    dns=systemd-resolved
    ```

2.  Tell explicitly to use the internal DHCP client (`dhcp-client.conf`):

    ```
    [main]
    dhcp=internal
    ```

3.  Use iwd for WiFi management (`wifi-backend.conf`):

    ```
    [device]
    wifi.backend=iwd
    ```

I activated a useful feature - [MAC randomization][mac_rand]. Just add lines below to a configuration file (e.g. `mac-randomization.conf`):

```
mac-randomization.conf
[device]
# "yes" is already the default for scanning
wifi.scan-rand-mac-address=yes
[connection]
wifi.cloned-mac-address=stable
connection.stable-id=${CONNECTION}/${BOOT}
```

Another thing I made was disabling hostname sending. It can be turned off only per connection in the corresponding connection profile. Profiles are stored in files under `/etc/NetworkManager/system-connections/` by default. If no connection is configured with NetworkManager, there won't be any files. Connection profiles are managed by `keyfile` plugin (see `nm-settings-keyfile(5)`), which is always enabled. Add `dhcp-send-hostname=false` below the `[ipv4]` group in the target config(s).

It can be handy to turn of IPv6 support for a wireless connection. Add `method=ignore` below the `[ipv6]` settings group.

[*NetworkManager*]: https://wiki.archlinux.org/index.php/NetworkManager
[mac_rand]: https://fedoramagazine.org/randomize-mac-address-nm/

### Wireless Management Daemon

I don't have any issues with [*wpa-supplicant*][], but I found its CLI as too complex, and fortunately, there is [*iwd*][] which is a modern WiFi management daemon with a simpler architecture. The iwd seems to be more advanced WiFi management solution for a regular user. And my experience is pretty solid with iwd except for one drawback: it tries to used my network device before udev cat rename it (see the [thread][iwd_issue]). So I need to restart the service every time I boot or resume (after suspend). At this point, I just gave up and commented out the udev rule for renaming "wlan0" to "wifi0". Still, the problem arises occasionally.

iwd comes with `iwctl` which is a CLI frontend for configuring a WiFi connection. It's an interactive utility that has commands autocompletion on &lt;Tab>. All options are available with `help` command.

For more info, check these links out:

* [iwd Wiki](https://iwd.wiki.kernel.org/)
* [The iwd Thread on Arch Linux Forum](https://bbs.archlinux.org/viewtopic.php?id=237074)

[*wpa-supplicant*]: https://wiki.archlinux.org/index.php/WPA_supplicant
[*iwd*]: https://wiki.archlinux.org/index.php/Iwd
[iwd_issue]: https://bbs.archlinux.org/viewtopic.php?pid=1818193#p1818193

### Clock synchronization

My hardware clock uses UTC. Time zone was configured during installation as follows:

```sh
# Change Region and City, e.g. Europe/Zurich
ln -sfv /usr/share/zoneinfo/Region/City /etc/localtime
# Generate /etc/adjtime
hwclock --systohc
```

For system time synchronization I'm using [systemd-timesyncd][st]. It's very easy to configure. NTP servers can be found on the [NTP project][ntps] site.

Commands:

* read hw clock: `hwclock --show`
* `timedatectl status`
* verbose information: `timedatectl timesync-status`

See also:

* [System Time](https://wiki.archlinux.org/index.php/System_time)

[ntps]: https://www.ntppool.org/en/
[st]: https://wiki.archlinux.org/index.php/Systemd-timesyncd

### VPN

I love OpenVPN. In this section, I'm going to describe some issues I was facing during setting up my system. There were two problems: 1) OVPN server was overwhelmed with error messages, but I didn't change a client configuration file (`*.ovpn`) or the server settings; 2) upload speed was literally zero according to speed test sites, but somehow web-pages loaded correctly for a few minutes after establishing a VPN connection.

Here is an example of those error messages:

```
Authenticate/Decrypt packet error: bad packet ID (may be a replay): [ #9 / time = (1524730596) Thu Apr 26 10:16:36 2018 ] -- see the man page entry for --no-replay and --replay-window for more info or silence this warning with --mute-replay-warnings
```

I didn't have those errors when I used Slackware. Long story short, as the error message suggests, all I needed was adding `mute-replay-warnings` to the server's config file. And the reason why the server gets the errors was because of my WiFi driver - `rtl8xxxu`. Let's look at the OpenVPN man page about `mute-replay-warnings`. Well, it says:

> Silence the output of replay warnings, which are a common *false alarm* on WiFi networks
>
> &copy; *openvpn(8)*

And how am I sure that this is a false alarm? Because if I use [`8723au`][*rtl8723au*] driver there are no errors anymore. [Solved]! And the good driver does not work on a system with Linux kernel version 4.20.x...

On a side note, the only thing that is still bothering me is why the driver makes those replays in the first place? I used *Wireshark* to see what's happening on my *tun* interface and on wireless one (when the VPN is turned off), and I saw quite a few errors. Looks like the driver tries hard to make the network connection reliable by making a lot of unreasonable duplication of some frames.

The next problem is about no upload speed. I even could not upload any file at any service. The solution turned out to be simple. And what it was was adding `mssfix 1372` to the client configuration file. A command to determine the right *maximum* value follows: `ping -M do -s <VALUE> -c 1 vpn.example.com`. My ISP can't handle IP packets with total size (including all headers) of 1400B. This value is called MTU. And `mssfix` instructs the client to not send packets with an overall size of more than the specified value, *not including* tunneling overhead which is 28B for TUN+UDP setup (20B - IP header, 8B - UDP). So `MSS=MTU-28B` in my case.

All the answers were in the man page for OpenVPN! Again, there's a great quote about the last issue:

> Both --fragment and --mssfix are designed to work around cases where Path MTU discovery is broken on the network path between OpenVPN peers.
>
> The usual symptom of such a breakdown is an OpenVPN connection which successfully starts, but then stalls during active usage.

Well, now, the finishing touch is to configure the OVPN plugin for NetworkManager ([`networkmanager-openvpn`][]).  Everything is described at [the link][nm-ovpn-gl-issue], but I duplicate it here. NetworkManager itself [implements][nm-ovpn-import] an ability to import OVPN settings from a file. But the script ignores `mssfix` *value* and puts just the `mssfix=yes` line into a connection profile which could be found under `/etc/NetworkManager/system-connections/`. I tried to change `yes` to `1372` without any success. The solution is to use `nmcli connection import type openvpn file <*.ovpn>` which uses the import functionality from the `networkmanager-openvpn` project.

About MTU:

* [Path MTU Discovery](http://packetlife.net/blog/2008/aug/18/path-mtu-discovery/) ([archived](https://web.archive.org/web/20180925073354/http://packetlife.net/blog/2008/aug/18/path-mtu-discovery/))
* [Path MTU discovery in practice](https://blog.cloudflare.com/path-mtu-discovery-in-practice/)
([archived](https://web.archive.org/web/20181111010020/https://blog.cloudflare.com/path-mtu-discovery-in-practice/))
* [Overhead added to each packet by OpenVPN?](https://openvpn.net/archive/openvpn-users/2004-11/msg00649.html)

More on OVPN:

* [Arch Wiki: OpenVPN](https://wiki.archlinux.org/index.php/OpenVPN)
* [GNOME's Gitlab: networkmanager-openvpn](https://gitlab.gnome.org/GNOME/NetworkManager-openvpn/)

[`networkmanager-openvpn`]: https://www.archlinux.org/packages/?name=networkmanager-openvpn
[nm-ovpn-gl-issue]: https://gitlab.gnome.org/GNOME/NetworkManager-openvpn
[nm-ovpn-import]: https://gitlab.freedesktop.org/NetworkManager/NetworkManager/blob/master/contrib/scripts/nm-import-openvpn

<!--
### SSH

???

### Firewall

iptables

* https://wiki.archlinux.org/index.php/Simple_stateful_firewall
* https://wiki.arcGNOME's Gitlab: hlinux.org/index.php/Nftables
* https://firehol.org/
* https://firehol.org/source-install/
* https://wiki.archlinux.org/index.php/Firehol
* https://docs.netdata.cloud/collectors/apps.plugin/
* https://github.com/firehol/firehol/wiki/Working-with-SYNPROXY


### Misc

TCP congestion algorithm (bbr) and /etc/sysctl.d/\*
(https://wiki.archlinux.org/index.php/Sysctl)

tc netem
netcat (nc)
ss
dig
ping
nmap
-->
