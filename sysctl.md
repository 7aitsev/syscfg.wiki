# sysctl

Kernel parameters you want to examine in your system to make it more secure and reliable.

Documentation can be found [here][korg_sysctl].

This ArchWiki guide on [sysctl configuration][aw_sysctl] is a good way to start.

[korg_sysctl]: https://www.kernel.org/doc/Documentation/sysctl/
[aw_sysctl]: https://wiki.archlinux.org/index.php/sysctl

### General

*   `kernel.sysrq`: controls the functions allowed to be invoked via the SysRq key

    On Arch Linux, the value is "16", so it is allowed to execute `(s)ync` function only. It is important that with such value there is no chance anyone is able to kill X or a screen lock. It seems like `un(r)aw` and `sa(k)` functions are not only useful to switch X to a `linux` console (tty*), but also does not compromise the security of the system. The use of those two functions is controlled by "0x4" bitmask.

*   `kernel.dmesg_restrict`: controls the use of *dmesg(8)*

*   `kernel.kptr_restrict`: controls restrictions on exposing kernel addresses

    0 - the address is hashed before printing

    1 - if there are no privilages, print zeroes

    2 - always print zeroes

    > When an attacker is trying to exploit the local kernel, it is often helpful to be able to examine where in memory the kernel, modules, and data structures live. As such, kernel addresses should be treated as sensitive information.
    >
    > Many files and interfaces contain these addresses (e.g. /proc/kallsyms, /proc/modules, etc), and this setting can censor the addresses. A value of "0" allows all users to see the kernel addresses. A value of "1" limits visibility to the root user, and "2" blocks even the root user.

*   `kernel.suid_dumpable`: controls if the core can be dumped from a setuid program

    Starting from version 4.20.12 the option no longer availiable.

    * [What does `kernel.suid_dumpable` mean?](https://serverfault.com/q/56800)

*   `net.core.bpf_jit_enable`: controls the use of BPF Just in Time (JIT) compiler

    Starting from version 4.20.12 the option no longer availiable.

*   `fs.protected_hardlinks` & `fs.protected_symlinks`: protect hard and soft links

    On many GNU/Linux distributions these settings are set to "1" explicitly.

    > These settings eliminate an entire class of security vulnerability: time-of-check-time-of-use cross-privilege attacks using guessable filenames (generally seen as "/tmp file race" vulnerabilities).

*   `kernel.yama.ptrace_scope`: 

    > The PTRACE system is used for debugging. With it, a single user process can attach to any other dumpable process owned by the same user. In the case of malicious software, it is possible to use PTRACE to access credentials that exist in memory (re-using existing SSH connections, extracting GPG agent information, etc).
    >
    > A PTRACE scope of "0" is the more permissive mode. A scope of "1" limits PTRACE only to direct child processes (e.g. "gdb name-of-program" and "strace -f name-of-program" work, but gdb's "attach" and "strace -fp $PID" do not). The PTRACE scope is ignored when a user has CAP_SYS_PTRACE, so "sudo strace -fp $PID" will work as before. For more details see: https://wiki.ubuntu.com/SecurityTeam/Roadmap/KernelHardening#ptrace
    >
    > For applications launching crash handlers that need PTRACE, exceptions can be registered by the debugee by declaring in the segfault handler specifically which process will be using PTRACE on the debugee: prctl(PR_SET_PTRACER, debugger_pid, 0, 0, 0);
    >
    > In general, PTRACE is not needed for the average running Ubuntu system. To that end, the default is to set the PTRACE scope to "1". This value may not be appropriate for developers or servers with only admin accounts.

*   `vm.mmap_min_addr`: set the amount of address space which a user process will be restricted from mmapping

    > Protect the zero page of memory from userspace mmap to prevent kernel NULL-dereference attacks against potential future kernel security vulnerabilities.

    On Arch Linux, the default value is "65536", but in order to run some *Wine* programs the value has to be set to "0". It's recommended to run `sysctl vm.mmap_min_addr=0` and change the option's value back to the default later.

### Networking (IPv4)

*   `net.ipv4.ip_forward`: forward packets between interfaces

*   `net.ipv4.{all,default}.rp_filter`: spoof protection (reverse-path filter)

    > 0 - No source validation.
    >
    > 1 - Strict mode as defined in RFC3704 Strict Reverse Path
    >
    > 2 - Loose mode as defined in RFC3704 Loose Reverse Path

*   `net.ipv4.tcp_syncookies`: prevent against the common "SYN flood attack"

*   `net.ipv4.tcp_congestion_control`: set the congestion control algorithm to be used for new connections

    * [Wi-Fi на Linux станет быстрее](https://habr.com/en/post/317548/) ([archived](https://web.archive.org/web/20180801030249/https://habr.com/post/317548/))
    * [BBR: Congestion-Based Congestion Control](https://queue.acm.org/detail.cfm?id=3022184) ([archived](https://web.archive.org/web/20190131161017/https://queue.acm.org/detail.cfm?id=3022184))

*   `net.core.default_qdisc`: the default queuing discipline to use for network devices

    * [FQ_CoDel — планировщик пакетов, который сделает все за вас](https://habr.com/ru/post/194274/) ([archived](https://web.archive.org/web/20180801225328/https://habr.com/post/194274/))

        To apply `fq_codl`, run `sudo tc qdisc add dev eth0 root fq_codel`.

*   `net.ipv4.tcp_ecn`: controls the use of Explicit Congestion Notification (ECN) by TCP

    > 0 - Disable ECN.
    >
    > 1 - Enable ECN when requested by incoming connections and also request ECN on outgoing connection attempts.
    >
    > 2 - Enable ECN when requested by incoming connections but do not request ECN on outgoing connections.

    * [About ECN and how to enable it](https://www.bufferbloat.net/projects/cerowrt/wiki/Enable_ECN/) ([archived](https://web.archive.org/web/20160424090341/http://www.bufferbloat.net/projects/cerowrt/wiki/Enable_ECN))

*   `net.ipv4.tcp_timestamps`: controls the use of TCP timestamps

*   `net.ipv4.{all,default}.accept_source_route`: accept or decline packets with the Strict Source Routing (SSR) or Loose Source Routing (LSR) option set

    * [RedHat: Security Guide: 4.4.3. Disabling Source Routing](https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/7/html/security_guide/sec-securing_network_access#sec-Disabling_Source_Routing)
    * [Маршрутизация от источника](https://it.wikireading.ru/9933)
*   `net.ipv4.conf.{all,default}.accept_redirects`: accept or decline ICMP redirect messages

*   `net.ipv4.conf.{all,default}.shared_media`: indicates that the media is shared with different subnets

    Overrides `*.secure_redirects` option.

*   `net.ipv4.conf.{all,default}.secure_redirects`: acceptance of secure ICMP redirected packets from a gateway

    The option could be set to "1" if there are more then one router in a network, otherwise, it's better to turn it off.

*   `net.ipv4.conf.{all,default}.send_redirects`: controls sending of ICMP redirect messages

    For a router: if there is at least two router in a network, then the option could be set to "1" in order to load-balance traffic between those routers.

*   `net.ipv4.tcp_fastopen = 3`: use of the TCP Fast Open feature

    > The values (bitmap) are
    >
    > 0x1: (client) enables sending data in the opening SYN on the client.
    >
    > 0x2: (server) enables the server support
    >
    > 0x4: (client) send data in the opening SYN regardless of cookie availability and without a cookie option.

*   `net.ipv4.tcp_mtu_probing`: controls the TCP Packetization-Layer Path MTU Discovery

    > 0 - Disabled
    >
    > 1 - Disabled by default, enabled when an ICMP black hole detected
    >
    > 2 - Always enabled, use initial MSS of tcp_base_mss.

*   `net.ipv4.tcp_rfc1337`: TCP stack behaves conforming to RFC1337

*   `net.ipv4.tcp_slow_start_after_idle`: time out the congestion window after an idle period

*   `net.ipv4.tcp_tw_reuse`: reuse of TIME-WAIT sockets for new connections

*   `net.ipv4.ip_local_port_range` & `net.ipv4.ip_local_reserved_ports`: useful for a server

    For reserved ports:

    > The format used for both input and output is a comma separated list of ranges (e.g. "1,2-4,10-10" for ports 1, 2, 3, 4 and 10).

### Sources

* [What is the difference between `all` and `default` in kernel setting?](https://unix.stackexchange.com/q/130796)
* [ArchWiki: sysctl](https://wiki.archlinux.org/index.php/sysctl#Configuration)
* [ArchWiki: Security: Kernel Hardening](https://wiki.archlinux.org/index.php/security#Kernel_hardening)
* [Linux глазами хакера: 14.11.1. Параметры ядра](https://it.wikireading.ru/9928)
* [Linux Advanced Routing & Traffic Control HOWTO](https://www.opennet.ru/docs/RUS/LARTC/x1727.html) ([archived](https://web.archive.org/web/20180629153755/http://www.opennet.ru/docs/RUS/LARTC/x1727.html))
