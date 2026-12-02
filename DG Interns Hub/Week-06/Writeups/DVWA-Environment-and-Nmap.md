# DVWA and Metasploitable 2 — Lab Setup and Service Discovery

**Status:** Completed (author-confirmed)  
**Hypervisor:** VMware Workstation  
**Attacker environment:** Kali Linux

## Environment

The author confirmed completion of the Week 06 practical lab activities using VMware and a running Kali Linux VM. DVWA and Metasploitable 2 were part of the assigned lab scope.

The exact VM versions, host-only subnet, target IP addresses and interface details have not been supplied in this repository and are therefore not reproduced here.

## Isolation

Keep the vulnerable training VMs on a VMware Host-only network. Do not use Bridged networking or expose DVWA/Metasploitable 2 to the public internet. Confirm each VM's adapter configuration before running any scan.

## Nmap service discovery

The assigned service/version discovery command is:

```bash
nmap -sV <lab-target>
```

The author confirmed completion of the scan activity. The exact target address, discovered services, command output and output filename have not been added to this repository.

## DVWA

The author confirmed completion of the DVWA practical activity. The exact setup result and selected DVWA security level have not been transcribed here.

## Evidence

Add the original VMware network settings, DVWA setup/security-level screenshot and Nmap output to the Evidence folder when publishing the supporting material. Do not substitute illustrative images for actual lab evidence.
