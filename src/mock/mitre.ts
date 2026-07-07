import type { MITRETactic } from '../types';

export const mitreData: MITRETactic[] = [
  {
    id: 'TA0043',
    name: 'Reconnaissance',
    techniques: [
      { id: 'T1595', name: 'Active Scanning', coverage: 'partial', count: 3 },
      { id: 'T1591', name: 'Gather Victim Org', coverage: 'detected', count: 7 },
      { id: 'T1589', name: 'Victim Identity', coverage: 'none' },
    ],
  },
  {
    id: 'TA0001',
    name: 'Initial Access',
    techniques: [
      { id: 'T1566', name: 'Spear Phishing', coverage: 'targeted', count: 12 },
      { id: 'T1078', name: 'Valid Accounts', coverage: 'detected', count: 5 },
      { id: 'T1190', name: 'Exploit Public App', coverage: 'partial', count: 2 },
    ],
  },
  {
    id: 'TA0002',
    name: 'Execution',
    techniques: [
      { id: 'T1059.001', name: 'PowerShell', coverage: 'detected', count: 18 },
      { id: 'T1047', name: 'Windows WMI', coverage: 'partial', count: 4 },
      { id: 'T1204', name: 'User Execution', coverage: 'detected', count: 9 },
    ],
  },
  {
    id: 'TA0003',
    name: 'Persistence',
    techniques: [
      { id: 'T1053', name: 'Scheduled Task', coverage: 'detected', count: 6 },
      { id: 'T1547', name: 'Boot Autostart', coverage: 'partial', count: 1 },
      { id: 'T1136', name: 'Account Created', coverage: 'targeted', count: 3 },
    ],
  },
  {
    id: 'TA0004',
    name: 'Privilege Escalation',
    techniques: [
      { id: 'T1055', name: 'Process Injection', coverage: 'detected', count: 8 },
      { id: 'T1548', name: 'Sudo Caching', coverage: 'none' },
      { id: 'T1068', name: 'Exploit Vuln', coverage: 'partial', count: 2 },
    ],
  },
  {
    id: 'TA0010',
    name: 'Exfiltration',
    techniques: [
      { id: 'T1048', name: 'Exfil via Alt Proto', coverage: 'detected', count: 4 },
      { id: 'T1041', name: 'Exfil Over C2', coverage: 'none' },
      { id: 'T1567', name: 'Exfil to Cloud', coverage: 'partial', count: 1 },
    ],
  },
];
