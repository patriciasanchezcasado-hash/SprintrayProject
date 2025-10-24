import { Resin, Printer, ResinType, WashDevice, CureDevice, TankType } from './types';

export const RESINS: Resin[] = [
  
   {
    id: 1,
    name: 'Ceramic Crown',
    type: ResinType.CeramicCrown,
    colors: [
      { name: 'Bleach', hex: '#F0EAD6' },
      { name: 'A1', hex: '#E0D6C1' },
      { name: 'A2', hex: '#D8C8B3' },
      { name: 'A3', hex: '#D5C4A1' },
      { name: 'B1', hex: '#E3DACE' },
      { name: 'C2', hex: '#C9B8A3' },
      { name: 'D2', hex: '#D4C5B1' }
    ],
    imageUrl: 'https://sprintray.com/es-es/wp-content/uploads/sites/4/2025/05/CROWN-bottle-and-PLATFORM-min-998x1024.png',
    availableThickness: [],
    description: 'Coronas (posteriores, anteriores y sobre implantes), Inlay y Onlays y Carillas.',
    compatibleWashDevices: [WashDevice.ProWashMax],
    compatibleCureDevices: [CureDevice.ProCure, CureDevice.NanoCure],
    compatibleTankTypes: [TankType.ArchKitPro2, TankType.CrownKitProS],
    moreInfo: 'https://sprintray-knowledge-base-public.s3.us-west-2.amazonaws.com/support/IFU/EU/IFU-016EU_11+-+SprintRay+Ceramic+Crown+IFU+(EU+only)/IFU-016EU_11+-+SprintRay+Ceramic+Crown+IFU+(Spanish).pdf'
  },
  {
    id: 3,
    name: 'Crown',
    type: ResinType.Crown,
    colors: [
      { name: 'A1', hex: '#E0D6C1' },
      { name: 'A2', hex: '#D8C8B3' },
      { name: 'A3', hex: '#D5C4A1' },
      { name: 'B1', hex: '#E3DACE' },
      { name: 'B3', hex: '#C9B9A9' },
      { name: 'C2', hex: '#C9B8A3' },
      { name: 'D3', hex: '#C4B5A1' }
    ],
    imageUrl: 'https://sprintray.com/es-es/wp-content/uploads/sites/4/2022/08/Sprintray-crown-a2dentin-buildplate-1024x1024.png',
    availableThickness: [],
    description: 'Coronas individuales <u>permanente</u>, inlays, onlays y carillas.',
    compatibleWashDevices: [WashDevice.ProWashMax],
    compatibleCureDevices: [CureDevice.ProCure, CureDevice.NanoCure],
    compatibleTankTypes: [TankType.ArchKitPro2, TankType.CrownKitProS],
    moreInfo: 'https://sprintray-knowledge-base-public.s3.us-west-2.amazonaws.com/support/IFU/EU/Crown+(EU%2C+CH%2C+UK)/SprintRay-Crown-IFU-EU.pdf'
  },
  {
    id: 2,
    name: 'Onx Tough 2',
    type: ResinType.OnxTough2,
    colors: [
      { name: 'Bleach', hex: '#F9F6EE' },
      { name: 'A1', hex: '#E0D6C1' },
      { name: 'A2', hex: '#D8C8B3' },
      { name: 'A3', hex: '#D5C4A1' },
      { name: 'B1', hex: '#E3DACE' },
    ],
    imageUrl: 'https://sprintray.com/es-es/wp-content/uploads/sites/4/2025/05/OT2-RESIN-BOTTLES-UPDATE@2x.png',
    availableThickness: [],
    description: 'Prótesis completas removibles y parciales y dientes preformados para prótesis.',
    compatibleWashDevices: [WashDevice.ProWashMax],
    compatibleCureDevices: [CureDevice.ProCure, CureDevice.NanoCure],
    compatibleTankTypes: [TankType.ArchKit, TankType.DuoKit],
    moreInfo: 'https://sprintray-knowledge-base-public.s3.us-west-2.amazonaws.com/support/IFU/EU/IFU-020EU_8+-+SprintRay+OnX+Tough+2+IFU+(EU+only)/IFU-020EU_8+-+SprintRay+OnX+Tough+2+IFU+(Spanish).pdf'
  },
  {
    id: 4,
    name: 'Temporary Crown and Teeth',
    // FIX: Corrected typo in enum from ResinType.TemporaryCrownAndTeet to ResinType.TemporaryCrownAndTeeth
    type: ResinType.TemporaryCrownAndTeeth,
    colors: [
      { name: 'A1', hex: '#E0D6C1' },
      { name: 'A2', hex: '#D8C8B3' },
      { name: 'A3', hex: '#D5C4A1' },
      { name: 'A3.5', hex: '#C7B69A' },
      { name: 'B1', hex: '#E3DACE' },
      { name: 'B2', hex: '#D9C9B9' },
      { name: 'Bleach', hex: '#F0EAD6' },
    ],
    imageUrl: 'https://sprintray.com/es-es/wp-content/uploads/sites/4/2022/01/TempCT_Serie-1024x1024.png',
    // FIX: Added missing 'availableThickness' property to conform to the Resin type.
    availableThickness: [],
    description: 'Resina para <u>provisionales</u> de larga duración y dientes para prótesis',
    compatibleWashDevices: [WashDevice.ProWashMax],
    compatibleCureDevices: [CureDevice.ProCure, CureDevice.NanoCure],
    compatibleTankTypes: [TankType.ArchKitPro2, TankType.ArchKit, TankType.CrownKitProS],
    moreInfo: 'https://sprintray-knowledge-base-public.s3.us-west-2.amazonaws.com/support/IFU/EU/Temp+Crown+(EU%2C+CH%2C+UK)/Sprintray_temp_rev7_Modul1_GB_US.pdf'
  },
];

export const PRINTERS: Printer[] = [
  {
    id: 'Midas',
    name: 'Midas',
    compatibleResinIds: [1, 2]
  },
  {
    id: 'Pro2',
    name: 'Pro 2',
    compatibleResinIds: [1, 2, 3, 4]
  },
  {
    id: 'ProS',
    name: 'Pro S',
    compatibleResinIds: [1, 2, 3, 4]
  },
 
];

export const ALL_COLORS = [...new Set(RESINS.flatMap(r => r.colors.map(c => c.name)))];