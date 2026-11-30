export type View = { file: string; label: string; alt: string };
export type Category = 'Residential' | 'Interiors' | 'Urban';
export type Study = {
  title: string;
  category: Category;
  description: string;
  views: View[];
  board?: string;
  year?: string;
};

const garden = { file: 'garden-frontage', label: 'Garden frontage', alt: 'Two homes with broad eaves and full-height glazing sit behind a planted street edge.' };
const daylight = { file: 'residence-day', label: 'Daylight exterior', alt: 'An upper storey clad in timber projects above the driveway of a landscaped house.' };
const dusk = { file: 'residence-dusk', label: 'Evening exterior', alt: 'At dusk, warm light picks out the balcony, timber cladding, and garden walls.' };
const crossing = { file: 'pedestrian-crossing', label: 'Pedestrian crossing', alt: 'A covered pedestrian bridge spans a busy road in front of a group of taller buildings.' };

export const featured = [garden, daylight, crossing];
export const email = 'xiamykaa@ue.edu.ph';
export const phone = { label: '+63 931 849 9125', href: 'tel:+639318499125' };
export const sections = [
  { id: 'about', name: 'About', fullName: 'About' },
  { id: 'projects', name: 'Work', fullName: 'Selected work' },
  { id: 'experience', name: 'Experience', fullName: 'Experience & education' },
];
export const eveningStudy: Study = {
  title: 'Daylight & dusk', category: 'Residential',
  description: 'Two perspectives study the same house at different hours. Daylight describes the depth of the roof and balcony. At dusk, the lighting picks out the timber facade and the passage from driveway to entrance.',
  views: [dusk, daylight],
};
export const studies: Study[] = [
  {
    title: 'Two-storey residential project', category: 'Residential', year: '2025',
    description: 'A design studio proposal that responds to site conditions, circulation, accessibility, and the needs of the household. The exhibit brings together three settings for daily life: a lantern-lit pool court, a shared living area, and a bedroom opening to daylight. The full set covers plans, elevations, sections, diagrams, and a digital presentation model.',
    views: [{ file: 'pool-court', label: 'Pool court', alt: 'A small pool reflects light from a stone garden wall beside a timber deck.' }],
    board: '/documents/residential-exhibit.pdf',
  },
  eveningStudy,
  {
    title: 'Planted streetscapes', category: 'Residential',
    description: 'Street-level and aerial perspectives explore how planting, parking, and rooflines shape the approach to a home.',
    views: [{ file: 'garden-aerial', label: 'Aerial perspective', alt: 'An overhead view shows the house roofs, covered parking, and tree canopies along a residential street.' }, garden, { file: 'landscaped-facade', label: 'Street elevation', alt: 'A low residential frontage with tall glazing and flowering shrubs frames a driveway.' }],
  },
  {
    title: 'The open living room', category: 'Interiors',
    description: 'A view from the dining table places the kitchen island, lounge seating, and circulation in one frame. Changes in the ceiling finish distinguish the adjoining spaces.',
    views: [{ file: 'living-interior', label: 'Dining and living area', alt: 'An oval dining table sits in front of an open kitchen, island seating, and a lounge.' }],
  },
  {
    title: 'Above the street', category: 'Urban',
    description: 'An elevated walkway connects the two sides of a road. From the pavement, the stair, planted edge, and shaded bridge reveal the crossing at three different heights.',
    views: [crossing],
  },
  {
    title: 'A vertical frontage', category: 'Urban',
    description: 'A slender street-facing volume uses vertical glazing and a projecting roof to draw the eye from the entrance to the top floor.',
    views: [{ file: 'vertical-facade', label: 'Facade perspective', alt: 'A narrow multistorey building with a glazed corner and projecting roof faces the street.' }],
  },
];

/* ---------- Résumé content (info/resume.pdf, November 2026) ---------- */

export type Entry = {
  kind: string;
  period: string;
  title: string;
  org?: string;
  text?: string;
  points?: string[];
};

export const experience: Entry[] = [
  {
    kind: 'Practice', period: 'Feb 2026 – Present', title: 'Draftsman',
    org: 'ADOVIC Consumer Goods Trading · Valenzuela City',
    points: [
      'Prepare and revise architectural drawings under the supervision of project architects.',
      'Produce 3D models and presentation visuals in Revit and D5.',
      'Organise drawing sets, material references, and project documentation.',
    ],
  },
  {
    kind: 'Education', period: '2022 – Present', title: 'BS in Architecture',
    org: 'University of the East · Caloocan',
    text: 'Coursework in Architectural Design, Building Technology, Building Utilities, History of Architecture, and Professional Practice.',
  },
  { kind: 'Scholarship', period: '2025 – 2026', title: 'PCSO Scholarship' },
  {
    kind: 'Membership', period: '2025 – 2026', title: 'UAPSA member',
    org: 'United Architects of the Philippines Student Auxiliary · University of the East chapter',
  },
];

export type ProjectRecord = {
  title: string;
  detail: string;
  year?: string;
  status?: string;
  /** Title of the matching study in the gallery, when it has images. */
  study?: string;
};

export const projectIndex: ProjectRecord[] = [
  {
    title: 'A Recreational Resort Community within a Master-Planned City', year: '2026', status: 'Presented',
    detail: 'Design studio project. Plans, elevations, sections, diagrams, and a digital presentation model responding to site conditions, circulation, accessibility, and user requirements.',
  },
  { title: 'A Proposed Redevelopment of Ramon Magsaysay Barangay Hall', status: 'Presented', detail: 'Research and design project.' },
  { title: 'Reimagined Civic Complex', status: 'Completed', detail: 'Brgy. Calumpang, Binangonan, Rizal.' },
  {
    title: 'Two-storey residential', year: '2025', study: 'Two-storey residential project',
    detail: 'Design studio project. Plans, elevations, sections, diagrams, and a digital presentation model.',
  },
];

export const software = ['AutoCAD', 'Revit', 'SketchUp', 'Adobe Photoshop', 'Enscape / Lumion'];
export const practices = ['Technical drawing', 'Model-making', 'Presentation design', '3D visualisation'];
