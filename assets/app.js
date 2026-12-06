const toolData=[
["Nmap","Reconnaissance","Network discovery and service inventory for authorized networks.","nmap.md","https://nmap.org/book/"],
["theHarvester","Reconnaissance","Collects publicly available domain-related information.","theharvester.md","https://github.com/laramies/theHarvester"],
["Recon-ng","Reconnaissance","Organizes approved reconnaissance workflows.","recon-ng.md","https://github.com/lanmaster53/recon-ng"],
["Shodan","Reconnaissance","Internet exposure awareness for owned infrastructure.","shodan.md","https://help.shodan.io/"],
["Greenbone / OpenVAS","Vulnerability assessment","Vulnerability management and assessment.","greenbone-openvas.md","https://greenbone.github.io/docs/"],
["Nuclei","Vulnerability assessment","Template-based security checks; review templates and scope.","nuclei.md","https://docs.projectdiscovery.io/tools/nuclei/overview"],
["Nikto","Vulnerability assessment","Web server assessment and configuration review.","nikto.md","https://github.com/sullo/nikto"],
["Burp Suite Community","Web application security","Inspect web traffic in controlled training environments.","burp-suite-community.md","https://portswigger.net/burp/documentation"],
["OWASP ZAP","Web application security","Open-source web application security testing.","owasp-zap.md","https://www.zaproxy.org/getting-started/"],
["Wireshark","Network analysis","Analyze packet captures for troubleshooting and defense.","wireshark.md","https://www.wireshark.org/docs/"],
["Hashcat","Password auditing","Audit password strength with approved synthetic test data.","hashcat.md","https://hashcat.net/wiki/"],
["John the Ripper","Password auditing","Password auditing using authorized test material.","john-the-ripper.md","https://www.openwall.com/john/doc/"],
["Aircrack-ng","Wireless security","Wireless security education in an owned, isolated lab.","aircrack-ng.md","https://www.aircrack-ng.org/documentation.html"],
["Kismet","Wireless security","Wireless monitoring for authorized environments.","kismet.md","https://www.kismetwireless.net/docs/"],
["BloodHound Community Edition","Identity security","Visualize Active Directory relationships and permissions.","bloodhound-ce.md","https://bloodhound.specterops.io/"],
["Ghidra","Reverse engineering","Analyze compiled programs and understand software behavior.","ghidra.md","https://ghidra-sre.org/"],
["radare2","Reverse engineering","Open-source binary analysis framework.","radare2.md","https://book.rada.re/"],
["Metasploit Framework","Security validation","Validate security controls in authorized, isolated labs.","metasploit-framework.md","https://docs.metasploit.com/"],
["sqlmap","Web application security","Study SQL injection issues in purpose-built training apps.","sqlmap.md","https://sqlmap.org/"]
];
const search=document.querySelector('#toolSearch'),filter=document.querySelector('#toolCategory'),grid=document.querySelector('#toolGrid'),count=document.querySelector('#resultCount');
if(search&&filter&&grid&&count){
 [...new Set(toolData.map(t=>t[1]))].sort().forEach(category=>{const option=document.createElement('option');option.value=category;option.textContent=category;filter.append(option)});
 function render(){const query=search.value.trim().toLowerCase(),category=filter.value;const matches=toolData.filter(t=>(!category||t[1]===category)&&t.slice(0,3).join(' ').toLowerCase().includes(query));grid.replaceChildren();count.textContent=matches.length+' of '+toolData.length+' tools';matches.forEach(t=>{const card=document.createElement('article');card.className='tool-card';const meta=document.createElement('div');meta.className='tool-meta';const tag=document.createElement('span');tag.className='tool-category';tag.textContent=t[1];meta.append(tag);const title=document.createElement('h3');title.textContent=t[0];const description=document.createElement('p');description.textContent=t[2];const links=document.createElement('div');links.className='tool-links';const guide=document.createElement('a');guide.href='docs/tools/'+t[3];guide.textContent='Read guide →';const official=document.createElement('a');official.href=t[4];official.textContent='Official docs ↗';official.target='_blank';official.rel='noopener noreferrer';links.append(guide,official);card.append(meta,title,description,links);grid.append(card)})}
 search.addEventListener('input',render);filter.addEventListener('change',render);render();
}
const toggle=document.querySelector('#menuToggle'),nav=document.querySelector('#nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}))}
