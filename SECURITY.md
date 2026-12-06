# Security Policy and Responsible Use

## Scope and authorization

This repository is an educational catalog, not authorization to test any system. Use security tools only against:
- Systems you own;
- A dedicated training lab; or
- Systems for which you have explicit, documented permission and a clearly defined scope.

Do not use this repository to facilitate unauthorized access, credential theft, surveillance, service disruption, or data exfiltration.

## Safe handling

- Keep test environments isolated from production networks.
- Use synthetic or explicitly approved test data.
- Do not commit passwords, API keys, tokens, private keys, customer data, or other secrets.
- Store local secrets outside version control and rotate any secret that may have been exposed.
- Follow each tool's license and official safety guidance.

## Reporting a repository issue

If you find a problem in this repository, open a GitHub issue with a clear description and the affected file. Do not include private credentials, personal data, or exploit details that could put a real system at risk.

For an issue involving an exposed secret, remove access and rotate the secret immediately; deleting it from the latest commit alone may not remove it from Git history.
