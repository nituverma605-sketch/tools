# Cybersecurity Tool Catalog

This catalog describes tools at a high level. Always consult the official documentation for current features, installation requirements, licensing, and safe-use guidance.

## 1. Reconnaissance and asset discovery

| Tool | Purpose | Official resource |
|---|---|---|
| Nmap | Network discovery and service inventory | https://nmap.org/book/ |
| theHarvester | Collects publicly available domain-related information | https://github.com/laramies/theHarvester |
| Recon-ng | Modular framework for authorized reconnaissance workflows | https://github.com/lanmaster53/recon-ng |
| Shodan | Search engine for internet-connected devices and services | https://help.shodan.io/ |

## 2. Vulnerability assessment

| Tool | Purpose | Official resource |
|---|---|---|
| Greenbone / OpenVAS | Vulnerability management and assessment | https://greenbone.github.io/docs/ |
| Nuclei | Template-based vulnerability detection | https://docs.projectdiscovery.io/tools/nuclei/overview |
| Nikto | Web server assessment tool | https://github.com/sullo/nikto |

## 3. Web application security

| Tool | Purpose | Official resource |
|---|---|---|
| Burp Suite Community | Web application security testing toolkit | https://portswigger.net/burp/documentation |
| OWASP ZAP | Open-source web application security scanner and proxy | https://www.zaproxy.org/getting-started/ |

## 4. Network analysis

| Tool | Purpose | Official resource |
|---|---|---|
| Wireshark | Network protocol analysis and troubleshooting | https://www.wireshark.org/docs/ |

## 5. Password auditing

| Tool | Purpose | Official resource |
|---|---|---|
| Hashcat | Password recovery and strength auditing with approved test material | https://hashcat.net/wiki/ |
| John the Ripper | Password auditing and recovery | https://www.openwall.com/john/doc/ |

Only use password-audit tools with hashes and accounts you own or are explicitly authorized to assess. Never attempt to obtain or crack another person's credentials.

## 6. Wireless security

| Tool | Purpose | Official resource |
|---|---|---|
| Aircrack-ng | Wireless network security assessment suite | https://www.aircrack-ng.org/documentation.html |
| Kismet | Wireless network and device detection for authorized monitoring | https://www.kismetwireless.net/docs/ |

Only assess wireless networks that you own or have explicit permission to test.

## 7. Identity and directory security

| Tool | Purpose | Official resource |
|---|---|---|
| BloodHound Community Edition | Visualizes relationships and permissions in Active Directory environments | https://bloodhound.specterops.io/ |

## 8. Reverse engineering

| Tool | Purpose | Official resource |
|---|---|---|
| Ghidra | Software reverse-engineering framework | https://ghidra-sre.org/ |
| radare2 | Framework for binary analysis | https://book.rada.re/ |

Analyze only software you are permitted to inspect. Respect licenses and applicable law.

## 9. Security testing frameworks

| Tool | Purpose | Official resource |
|---|---|---|
| Metasploit Framework | Security validation framework used in controlled assessments and labs | https://docs.metasploit.com/ |
| sqlmap | Helps assess SQL injection issues in authorized test applications | https://sqlmap.org/ |

Use these only in isolated training labs or within a written assessment scope.

## Catalog maintenance

Before adding a tool, include:
- Name and official project link.
- A short, neutral description.
- Category and intended defensive or educational use.
- License or pricing notes when verified.
- Documentation and safe-practice references.

Avoid unverified download mirrors. Prefer official project sites and repositories.
