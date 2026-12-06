# Networking Fundamentals for Cybersecurity

A strong networking foundation helps you understand security tools and interpret findings safely.

## Core concepts

| Concept | Explanation |
|---|---|
| IP address | Logical address identifying an interface on an IP network |
| MAC address | Link-layer identifier used on a local network segment |
| Subnet | Logical grouping of IP addresses |
| Router | Forwards traffic between networks |
| Switch | Connects devices within a local network |
| DNS | Resolves domain names to records such as IP addresses |
| DHCP | Provides network configuration to clients automatically |
| Port | Numbered endpoint used by a transport-layer service |
| TCP | Connection-oriented transport protocol |
| UDP | Connectionless transport protocol |
| HTTP/HTTPS | Web communication protocols; HTTPS protects traffic using TLS |
| TLS | Cryptographic protocol that protects data in transit |
| Firewall | Applies rules to permitted network traffic |
| VPN | Creates a protected tunnel between endpoints or networks |

## How a web request works

1. A user enters a domain name in a browser.
2. DNS helps the device discover the destination address.
3. The device establishes network communication.
4. For HTTPS, TLS negotiates protected communication.
5. The browser sends an HTTP request.
6. The server returns an HTTP response.
7. The browser renders the result.

## Defensive principles

- Segment networks to limit unnecessary communication.
- Expose only services that are required.
- Keep routers, firewalls, and servers updated.
- Prefer encrypted protocols and strong authentication.
- Monitor logs and investigate unexpected changes.
- Maintain an accurate inventory of authorized devices and services.

## Study checklist

- [ ] Explain IPv4 and IPv6 at a high level.
- [ ] Explain DNS and DHCP.
- [ ] Distinguish TCP from UDP.
- [ ] Explain ports and common services.
- [ ] Describe routers, switches, and firewalls.
- [ ] Explain why TLS matters.
- [ ] Read a basic network diagram.

## Learning resources

- [Cloudflare Learning Center](https://www.cloudflare.com/learning/)
- [Cisco Networking Academy](https://www.netacad.com/)
- [Wireshark documentation](https://www.wireshark.org/docs/)
