# Nuclei

**Category:** Template-based vulnerability assessment  
**Official documentation:** https://docs.projectdiscovery.io/tools/nuclei/overview  
**Official project:** https://github.com/projectdiscovery/nuclei

## What it is
Nuclei is a configurable scanner that uses templates to check for known conditions and potential security issues. Templates vary in impact and should be reviewed before use.

## Common defensive uses
- Validate known exposure patterns in approved environments.
- Support repeatable security checks.
- Help teams confirm remediation in a test environment.

## Beginner installation
Use the official ProjectDiscovery installation documentation for your operating system and verify that the release comes from the official project. Review template sources and update practices.

## Safe first steps
Begin with non-invasive checks in a local lab. Read templates before use and understand what network requests they make.

## Learning prerequisites
HTTP, DNS, TLS, web architecture, and vulnerability management.

## Safety notes
Only assess authorized targets. Some checks can be intrusive; avoid high-impact templates unless explicitly approved.
