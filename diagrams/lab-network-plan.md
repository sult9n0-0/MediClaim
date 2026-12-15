# MediClaim Isolated Lab Network Plan

**Date:** 2026-12-13
**Status:** Proposed design; not yet implemented.

## Objectives

Build an isolated healthcare claims-processing security lab with separate remote-access, application, and database/backup zones.

No Bridged networking is permitted for simulation VMs.

## Proposed network allocation

| Zone | VirtualBox Internal Network | Subnet | Gateway |
|---|---|---|---|
| Remote Access / DMZ | MC-DMZ | 10.10.10.0/24 | 10.10.10.1 |
| Application | MC-APP | 10.10.20.0/24 | 10.10.20.1 |
| Database / Backup | MC-DATA | 10.10.30.0/24 | 10.10.30.1 |
| Monitoring (optional) | MC-MON | 10.10.40.0/24 | 10.10.40.1 |

## Proposed VM inventory

| Role | Address | Purpose |
|---|---|---|
| Firewall/router | .1 in each subnet | Routing and filtering |
| Test machine | 10.10.10.10 | Controlled security testing |
| MediClaim Ubuntu endpoint | 10.10.20.10 | Application and endpoint telemetry |
| Database/backup VM | 10.10.30.10 | Synthetic data and protected backups |
| Wazuh manager | 10.10.40.10 | Central monitoring |

These addresses are proposals, not configured assignments.

## Initial traffic policy

Default deny between zones.

- DMZ to application: allow only required application services.
- DMZ to database: deny direct access.
- Application to database: allow only required database services.
- Application to backup: allow only required backup services.
- Monitoring to endpoints: allow required agent and logging traffic.
- Unspecified inter-zone traffic: deny and log.

Exact ports must be documented before firewall implementation.

## Current management configuration

MediClaim-Ubuntu currently uses VirtualBox NAT.

SSH forwarding is configured from host 127.0.0.1:2222 to guest TCP 22.

The current VM has no Bridged adapter. This does not mean the proposed three-zone network is implemented.

## Resource constraints

The host has approximately 8 GB physical RAM. The current Ubuntu VM has 4096 MB RAM and 2 vCPUs.

Deploy services in stages. Assess host memory before starting additional VMs. Avoid running all resource-intensive VMs simultaneously.

## Implementation sequence

1. Snapshot existing VMs.
2. Deploy firewall/router.
3. Create VirtualBox Internal Networks.
4. Assign static addresses.
5. Verify gateway and routing.
6. Implement default-deny firewall rules.
7. Test legitimate application traffic.
8. Test blocked cross-zone traffic.
9. Capture baseline and post-segmentation Nmap results.
10. Preserve configurations, logs, and screenshots.

## Safety

Use synthetic data only, authorized lab machines, and isolated VirtualBox networks. Never use Bridged networking for attacker/test VMs.

## Status

This document describes the proposed architecture. Network segmentation and firewall enforcement remain unimplemented.