# Extra Plays — Ethical Hacking & Cybersecurity Toolkit

A curated, beginner-friendly reference to widely used cybersecurity tools, organized by purpose with links to official documentation and learning resources.

> **Use responsibly:** This repository is for education, defensive security, and assessments you are explicitly authorized to perform. Only test systems you own or have written permission to assess. Do not use these tools to access, disrupt, monitor, or collect data from other people or systems without authorization.

## Project goals

- Organize common security tools by category.
- Explain each tool's role at a high level.
- Link to official project documentation.
- Encourage safe labs, responsible disclosure, and good security habits.
- Keep the catalog maintainable as tools and documentation change.

## Tool categories

| Category | Examples | What the category covers |
|---|---|---|
| Reconnaissance & asset discovery | Nmap, theHarvester, Recon-ng, Shodan | Understanding an authorized asset inventory and publicly exposed information |
| Vulnerability assessment | Greenbone/OpenVAS, Nuclei, Nikto | Identifying and documenting potential security weaknesses |
| Web application security | Burp Suite Community, OWASP ZAP | Reviewing web application security in owned or permitted test environments |
| Network analysis | Wireshark | Understanding network traffic and troubleshooting |
| Password-audit utilities | Hashcat, John the Ripper | Auditing password strength using approved test data |
| Wireless security | Aircrack-ng, Kismet | Assessing wireless configurations on networks you administer or are authorized to test |
| Active Directory assessment | BloodHound Community Edition | Understanding identity relationships and exposure in an authorized directory environment |
| Reverse engineering | Ghidra, radare2 | Analyzing software and understanding program behavior |
| Security testing frameworks | Metasploit Framework | Validating security controls in isolated, authorized labs |

See **[docs/TOOL-CATALOG.md](docs/TOOL-CATALOG.md)** for the catalog and documentation links.

## Suggested repository structure

```text
tools/
├── README.md
├── LICENSE
├── SECURITY.md
├── CONTRIBUTING.md
└── docs/
    └── TOOL-CATALOG.md
```

## Learning path

1. Learn networking fundamentals: IP addresses, DNS, ports, protocols, and HTTP.
2. Learn Linux and command-line basics.
3. Practice traffic analysis and asset inventory in your own lab.
4. Study common vulnerability classes and secure configuration.
5. Learn web security using intentionally vulnerable training applications.
6. Write clear findings and remediation recommendations.

## Safe practice environments

Use intentionally vulnerable applications and training environments designed for security education. Keep practice systems isolated and never use public targets unless you have explicit permission and a defined scope.

## Contributing

Suggestions and corrections are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## Security and responsible use

Read [SECURITY.md](SECURITY.md) for the project's responsible-use and vulnerability-reporting guidance.

## Disclaimer

This repository is an educational reference. Listing a tool does not imply endorsement of misuse or permission to test any target. You are responsible for complying with applicable laws, contracts, and rules of engagement.
