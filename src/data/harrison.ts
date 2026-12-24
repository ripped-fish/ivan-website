export interface CampaignActivity {
  title: string;
  id: string;
  rows: { name: string; width: number; height: number; alt: string }[][];
}

export const harrisonActivities: CampaignActivity[] = [
  {
    title: 'Slollicum Peak',
    id: 'slollicum-peak',
    rows: [
      [
        { name: 'DSC09651-5', width: 1800, height: 1200, alt: 'Hiker climbing over mossy rocks' },
        { name: 'DSC09662-3', width: 1440, height: 1800, alt: 'Hiker framed by foliage' },
      ],
      [
        { name: 'DSC09930-3', width: 1800, height: 1200, alt: 'Hikers watching the sun near the horizon' },
        { name: 'Destination', width: 1800, height: 1200, alt: 'Hiker overlooking the lake from a mountain peak' },
      ],
    ],
  },
  {
    title: 'Sasquatch Inn',
    id: 'sasquatch-inn',
    rows: [
      [
        { name: 'DSC00254-4', width: 1800, height: 1200, alt: 'Guests in a lodge room' },
        { name: 'DSC00286-2', width: 1800, height: 1200, alt: 'Open-air restaurant patio' },
        { name: 'DSC00352-4', width: 1800, height: 1200, alt: 'Lodge among evergreens' },
      ],
    ],
  },
  {
    title: 'Harrison Bluffs',
    id: 'harrison-bluffs',
    rows: [
      [
        { name: 'DSC00521-4', width: 1440, height: 1800, alt: 'Climber seen from above' },
        { name: 'DSC00564-2', width: 1800, height: 1200, alt: 'Hikers at a mossy cliff' },
      ],
      [
        { name: 'DSC00609-3', width: 1800, height: 1200, alt: 'Climber beneath towering trees' },
        { name: 'DSC00757-3', width: 1800, height: 1200, alt: 'Climber moving across a rock face' },
      ],
    ],
  },
  {
    title: 'Wells Farm Market',
    id: 'wells-farm-market',
    rows: [
      [
        { name: 'DSC00432-2', width: 1800, height: 1200, alt: 'Produce at a farm stand' },
        { name: 'DSC00451-3', width: 1800, height: 1200, alt: 'Visitors walking toward a greenhouse' },
      ],
    ],
  },
  {
    title: 'Harrison Mills',
    id: 'harrison-mills',
    rows: [
      [
        { name: 'DJI_20260917071349_0154_D-3', width: 1800, height: 1200, alt: 'Farmland beside the water' },
        { name: 'DJI_20260917075633_0176_D-3', width: 1800, height: 1200, alt: 'Sunlit wooded shoreline' },
        { name: 'DJI_20260917084655_0209_D', width: 1800, height: 1200, alt: 'River channels winding through the valley' },
      ],
    ],
  },
  {
    title: 'Sturgeon Fishing',
    id: 'sturgeon-fishing',
    rows: [
      [
        { name: 'DJI_20261023093946_0064_D-4', width: 1440, height: 1800, alt: 'Fishing boat on green water' },
        { name: 'DJI_20261023135312_0085_D-3', width: 1800, height: 1200, alt: 'Curving sandbar seen from above' },
        { name: 'DSC02827', width: 1440, height: 1800, alt: 'View through the fishing boat cabin' },
      ],
      [
        { name: 'DSC02967', width: 1440, height: 1800, alt: 'Anglers supporting a sturgeon' },
        { name: 'DSC03020', width: 1800, height: 1200, alt: 'Fishing rod raised beside the motor' },
      ],
      [
        { name: 'DSC03129', width: 1800, height: 1200, alt: 'Sunlight on lakeside trees' },
        { name: 'DSC03153-2', width: 1440, height: 1800, alt: 'Anglers beside a boat' },
      ],
    ],
  },
  {
    title: 'Salmon Run',
    id: 'salmon-run',
    rows: [
      [
        { name: 'DJI_20261024132714_0139_D-2', width: 1800, height: 1200, alt: 'Road through autumn forest' },
        { name: 'DSC03166-5', width: 1440, height: 1800, alt: 'Salmon beneath the surface' },
      ],
      [
        { name: 'DSC03661-2', width: 1440, height: 1800, alt: 'Turquoise water in a pool' },
        { name: 'DSC03875-5-copy', width: 1440, height: 1800, alt: 'Salmon leaping over a cascade' },
      ],
    ],
  },
  {
    title: 'Eagle Boat Tour',
    id: 'eagle-boat-tour',
    rows: [
      [
        { name: 'DSC08121-2', width: 1800, height: 1200, alt: 'Guests with binoculars on a boat' },
        { name: 'DSC08297', width: 1800, height: 1200, alt: 'Wildlife watching from the cabin' },
      ],
      [
        { name: 'DSC08341-2', width: 1800, height: 1200, alt: 'Visitors on a dock' },
        { name: 'DSC09651-5-2', width: 1350, height: 1800, alt: 'Bald eagle soaring overhead' },
      ],
    ],
  },
  {
    title: 'Geodome at The Lodge',
    id: 'geodome-at-the-lodge',
    rows: [
      [
        { name: 'DJI_20261125074645_0420_D-2', width: 1440, height: 1800, alt: 'Geodesic dome among trees' },
        { name: 'DSC00128-3', width: 1440, height: 1800, alt: 'Guests at the dome window' },
        { name: 'DSC00280-3', width: 1440, height: 1800, alt: 'Guests inside a barrel sauna' },
      ],
      [
        { name: 'DSC00366-2', width: 1440, height: 1800, alt: 'Guests outside a sauna' },
        { name: 'DSC00405-3', width: 1440, height: 1800, alt: 'Couple by a lakeside fire' },
        { name: 'DSC03507-3', width: 1440, height: 1800, alt: 'Indoor pool beneath a timber roof' },
        { name: 'DSC09926-Edit-4', width: 1435, height: 1800, alt: 'Guests in a bath beneath panoramic windows' },
      ],
    ],
  },
  {
    title: 'Rainbow Falls',
    id: 'rainbow-falls',
    rows: [
      [
        { name: 'DJI_20261125124821_0667_D-4', width: 1440, height: 1800, alt: 'A visitor standing at the base of Rainbow Falls' },
        { name: 'DSC00529-3', width: 1800, height: 1200, alt: 'Waterfall in a forested gorge' },
      ],
    ],
  },
  {
    title: 'Harrison Lookout',
    id: 'harrison-lookout',
    rows: [
      [
        { name: 'DJI_20261129162344_0735_D-4', width: 1800, height: 1350, alt: 'Aerial view of the lookout above a forested lake' },
        { name: 'DJI_20261129163034_0764_D-3', width: 1440, height: 1800, alt: 'Dome overlooking misty mountains' },
      ],
    ],
  },
];
