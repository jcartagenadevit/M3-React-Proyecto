import type { IconName } from '../components/Icon'

/** Static marketing content ported (and translated) from the base TechFix Agenda project. */

export interface Service {
  icon: IconName
  title: string
  description: string
}

export interface Industry {
  title: string
  description: string
}

export interface Technician {
  initials: string
  name: string
  role: string
  description: string
  certifications: readonly string[]
}

export const SERVICES: readonly Service[] = [
  {
    icon: 'laptop',
    title: 'Endpoint Management',
    description:
      'Configuration and troubleshooting of policies on macOS, Linux and Windows devices via MDM.',
  },
  {
    icon: 'network',
    title: 'Infrastructure & Networks',
    description: 'IP conflict resolution, VLAN segmentation, and VPN access configuration.',
  },
  {
    icon: 'cpu',
    title: 'Hardware Maintenance',
    description: 'Physical fault diagnostics, RAM upgrades and equipment optimization.',
  },
]

export const INDUSTRIES: readonly Industry[] = [
  {
    title: 'Healthcare & Clinics',
    description:
      'Support for connected medical equipment, 24/7 operational continuity and secure networks aligned with patient data privacy.',
  },
  {
    title: 'Education',
    description:
      'Management of computer labs, campus Wi-Fi networks and device management for schools and universities.',
  },
  {
    title: 'Finance & Banking',
    description:
      'High infrastructure availability, endpoint hardening and regulatory compliance for financial institutions.',
  },
  {
    title: 'Retail & Commerce',
    description:
      'Point-of-sale (POS) support, multi-site networks and hardware maintenance for retail chains.',
  },
]

export const TECHNICIANS: readonly Technician[] = [
  {
    initials: 'CA',
    name: 'Carlos Andrade',
    role: 'Hardware Support',
    description:
      'Diagnosis of physical faults and preventive maintenance of desktop and laptop computers.',
    certifications: ['CompTIA A+', 'CompTIA Server+'],
  },
  {
    initials: 'MS',
    name: 'Mariana Solís',
    role: 'Hardware Support',
    description:
      'Component repair, memory/storage upgrades and hardware warranty tracking.',
    certifications: ['CompTIA A+', 'HP ASE'],
  },
  {
    initials: 'DH',
    name: 'Diego Herrera',
    role: 'Operating Systems',
    description:
      'Administration and support of Windows Server and macOS for corporate environments.',
    certifications: ['Microsoft Certified: Windows Server', 'Apple ACSP'],
  },
  {
    initials: 'VR',
    name: 'Valentina Rojas',
    role: 'Operating Systems',
    description: 'Configuration and troubleshooting of Linux distributions and Apple devices.',
    certifications: ['LPIC-1', 'Apple ACSP'],
  },
  {
    initials: 'AP',
    name: 'Andrés Peña',
    role: 'Networks & VPN',
    description: 'VLAN segmentation design and resolution of IP addressing conflicts.',
    certifications: ['Cisco CCNA', 'CompTIA Network+'],
  },
  {
    initials: 'CT',
    name: 'Camila Torres',
    role: 'Networks & VPN',
    description:
      'Configuration of secure VPN access and network infrastructure monitoring.',
    certifications: ['Cisco CCNA Security', 'CompTIA Security+'],
  },
  {
    initials: 'JM',
    name: 'Javier Muñoz',
    role: 'Device Management (MDM)',
    description: 'Deployment and management of Intune policies for Windows device fleets.',
    certifications: ['Microsoft Endpoint Administrator Associate'],
  },
  {
    initials: 'PV',
    name: 'Paola Vintimilla',
    role: 'Device Management (MDM)',
    description: 'MDM profile administration and policy compliance on Apple devices.',
    certifications: ['Apple Deployment and Management (Mosyle)'],
  },
]
