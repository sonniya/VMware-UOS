
export enum AppStep {
  // VMware Workstation Steps
  VM_DASHBOARD = 'VM_DASHBOARD',
  WIZARD_WELCOME = 'WIZARD_WELCOME',
  WIZARD_SOURCE = 'WIZARD_SOURCE',
  WIZARD_GUEST_OS = 'WIZARD_GUEST_OS',
  WIZARD_NAME_LOC = 'WIZARD_NAME_LOC',
  WIZARD_DISK = 'WIZARD_DISK',
  WIZARD_READY = 'WIZARD_READY',
  WIZARD_CUSTOMIZE_HW = 'WIZARD_CUSTOMIZE_HW', // Modal state
  
  // VM Pre-boot
  VM_CREATED_VIEW = 'VM_CREATED_VIEW',
  
  // UOS Installation Steps
  BOOT_MENU = 'BOOT_MENU',
  BOOT_LOADING = 'BOOT_LOADING',
  UOS_LANG = 'UOS_LANG',
  UOS_SUMMARY = 'UOS_SUMMARY',
  UOS_NET_HOST = 'UOS_NET_HOST', // Detailed config
  UOS_PARTITION = 'UOS_PARTITION', // Detailed config
  UOS_ROOT_PASS = 'UOS_ROOT_PASS', // Detailed config
  UOS_CREATE_USER = 'UOS_CREATE_USER', // Detailed config
  UOS_INSTALLING = 'UOS_INSTALLING',
  UOS_COMPLETE = 'UOS_COMPLETE',
  
  // Post Install
  UOS_LICENSE = 'UOS_LICENSE',
  UOS_LOGIN = 'UOS_LOGIN',
  UOS_DESKTOP = 'UOS_DESKTOP'
}

export interface Partition {
  mountPoint: string;
  size: number; // in MB
  fsType: string;
  deviceType: string;
}

export interface VMState {
  name: string;
  location: string;
  diskSize: number;
  memory: number;
  processors: number;
  isoLoaded: boolean;
  networkMode: 'bridged' | 'nat' | 'host-only';
  partitions: Partition[];
  rootPasswordSet: boolean;
  userCreated: boolean;
  userName: string;
}

export const DEFAULT_VM_STATE: VMState = {
  name: 'server01',
  location: 'D:\\UOS V20E\\server01',
  diskSize: 100,
  memory: 2048,
  processors: 1,
  isoLoaded: false,
  networkMode: 'nat',
  partitions: [],
  rootPasswordSet: false,
  userCreated: false,
  userName: 'wm'
};
