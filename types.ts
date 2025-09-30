export enum ResinType {
  CeramicCrown = 'Ceramic Crown',
  OnxTough2 = 'Onx Tough 2',
  Crown = 'Crown',
  TemporaryCrownAndTeeth = 'Temporary Crown and Teeth',
}

export enum WashDevice {
  ProWashMax = 'Pro Wash/Dry',
}

export enum CureDevice {
  ProCure = 'ProCure',
  NanoCure = 'NanoCure',
}

export enum TankType {
  ArchKit = 'Arch Kit',
  DuoKit = 'Duo Kit',
  CrownKitProS = 'Crown Kit (Pro S)',
  ArchKitPro2 = 'Arch Kit (Pro 2)',
}

export interface ResinColor {
  name: string;
  hex: string;
}


export interface Resin {
  id: number;
  name: string;
  type: ResinType;
  colors: ResinColor[];
  imageUrl: string;
  availableThickness: number[]; // in microns (μm)
  description: string;
  compatibleWashDevices: WashDevice[];
  compatibleCureDevices: CureDevice[];
  compatibleTankTypes: TankType[];
  moreInfo?: string;
}

export interface Printer {
  id: string;
  name:string;
  compatibleResinIds: number[];
}

export interface Filters {
  name: string;
  resinType: ResinType | 'all';
  color: string | 'all';
}

export enum NotificationType {
  Success = 'success',
  Error = 'error',
  Info = 'info',
}

export interface Notification {
  id: number;
  message: string;
  type: NotificationType;
}