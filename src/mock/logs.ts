import type { LogEntry } from '../types';

export const logsData: LogEntry[] = [
  {
    id: 'LOG-00001',
    timestamp: '2026-07-07T03:45:21Z',
    severity: 'info',
    hostname: 'HOST-042',
    username: 'j.smith',
    sourceIp: '10.0.1.42',
    eventType: 'authentication_success',
    source: 'Active Directory',
    message: "User 'j.smith' login success on HOST-042",
    raw: '{"eventId":4624,"host":"HOST-042","user":"j.smith","ip":"10.0.1.42","result":"success"}',
  },
  {
    id: 'LOG-00002',
    timestamp: '2026-07-07T03:45:19Z',
    severity: 'high',
    hostname: 'WRK-MKT-04',
    username: 'j.smith',
    sourceIp: '10.0.4.112',
    eventType: 'malware_detected',
    mitreTechnique: 'T1003.001',
    source: 'EDR',
    message: 'Mimikatz.exe detected by EDR agent',
    raw: '{"eventId":"EDR-1001","file":"mimikatz.exe","hash":"92abc...","action":"blocked"}',
  },
  {
    id: 'LOG-00003',
    timestamp: '2026-07-07T03:45:15Z',
    severity: 'critical',
    hostname: 'WIN-DC-01',
    username: 'administrator',
    sourceIp: '185.22.45.10',
    eventType: 'brute_force',
    mitreTechnique: 'T1110.001',
    source: 'Firewall',
    message: 'SSH Brute Force from 185.122.4.15 – 342 attempts in 60s',
    raw: '{"src":"185.22.45.10","dst":"10.0.0.5","proto":"SSH","attempts":342,"window":"60s"}',
  },
  {
    id: 'LOG-00004',
    timestamp: '2026-07-07T03:44:58Z',
    severity: 'medium',
    hostname: 'WKSTN-DEV-15',
    username: 'a.garcia',
    sourceIp: '10.0.5.45',
    eventType: 'dns_query',
    mitreTechnique: 'T1071.004',
    source: 'DNS',
    message: 'Suspicious DNS query to known malware C2 domain',
    raw: '{"query":"update.evil-c2.io","type":"A","src":"10.0.5.45"}',
  },
  {
    id: 'LOG-00005',
    timestamp: '2026-07-07T03:44:45Z',
    severity: 'info',
    hostname: 'FW-CORP-01',
    username: 'system',
    sourceIp: '192.168.0.1',
    eventType: 'firewall_allow',
    source: 'Firewall',
    message: 'Outbound HTTPS traffic allowed to cdn.microsoft.com',
    raw: '{"action":"allow","dst":"cdn.microsoft.com","port":443,"proto":"HTTPS"}',
  },
  {
    id: 'LOG-00006',
    timestamp: '2026-07-07T03:44:33Z',
    severity: 'high',
    hostname: 'SRV-FIN-02',
    username: 'k.patel',
    sourceIp: '10.0.1.22',
    eventType: 'privilege_escalation',
    mitreTechnique: 'T1055',
    source: 'EDR',
    message: 'Process injection detected in lsass.exe',
    raw: '{"pid":724,"process":"lsass.exe","injector":"svchost.exe","technique":"T1055"}',
  },
];

// Generates a new random log entry for live feed simulation
export function generateRandomLogEntry(): LogEntry {
  const severities = ['info', 'low', 'medium', 'high', 'critical'] as const;
  const hosts = ['WIN-DC-01', 'WRK-MKT-04', 'WKSTN-DEV-15', 'SRV-FIN-02', 'FW-CORP-01', 'HOST-042'];
  const users = ['j.smith', 'k.patel', 'a.garcia', 'j.martinez', 'system', 'm.jones'];
  const events = ['authentication_success', 'authentication_failure', 'file_access', 'network_connection', 'process_created', 'dns_query'];
  const sources = ['Active Directory', 'EDR', 'Firewall', 'DNS', 'SIEM Agent', 'Cloud'];
  const messages = [
    'User login attempt from external IP',
    'File access on sensitive share',
    'Network connection to public IP',
    'New process spawned by user',
    'DNS query to unknown domain',
    'Heartbeat received from agent',
    'Policy violation detected',
    'Scheduled task triggered',
  ];

  const randomEl = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

  return {
    id: `LOG-${Date.now()}`,
    timestamp: new Date().toISOString(),
    severity: randomEl(severities),
    hostname: randomEl(hosts),
    username: randomEl(users),
    sourceIp: `10.0.${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 255)}`,
    eventType: randomEl(events),
    source: randomEl(sources),
    message: randomEl(messages),
  };
}
