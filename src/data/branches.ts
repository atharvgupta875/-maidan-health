import { branchesDataAr } from "./branchesAr";
export interface BranchService {
  name: string;
  icon: string; // lucide icon name hint
}

export interface BranchDoctor {
  id: string;
  name: string;
  specialty: string;
  initials: string;
  accentColor: string;
}

export interface Branch {
  id: string;
  name: string;
  tagline: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  coordinates: { lat: number; lng: number };
  openingHours: { day: string; hours: string }[];
  services: string[];
  doctors: BranchDoctor[];
  gallery: { caption: string; gradient: string }[];
  directions: string;
  parking: string;
  nearbyLandmarks: { name: string; distance: string }[];
  stats: { label: string; value: string }[];
  accentGradient: string;
  badgeColor: string;
  established: number;
}

const branchesDataEn: Branch[] = [
  {
    id: 'downtown',
    name: 'Downtown Medical Center',
    tagline: 'Our Flagship Campus',
    description:
      'The crown jewel of Maidan Health — a 200-bed, LEED Gold-certified facility offering the full spectrum of tertiary care. Home to our Level I Trauma Center and pioneering research labs.',
    address: '1200 Park Avenue, Downtown, New York, NY 10028',
    phone: '+1 (212) 555-0100',
    email: 'downtown@maidanhealth.com',
    coordinates: { lat: 40.7831, lng: -73.9712 },
    openingHours: [
      { day: 'Monday – Friday', hours: '7:00 AM – 9:00 PM' },
      { day: 'Saturday', hours: '8:00 AM – 6:00 PM' },
      { day: 'Sunday', hours: '9:00 AM – 4:00 PM' },
      { day: 'Emergency', hours: '24/7' },
    ],
    services: [
      'Cardiology & Cardiac Surgery',
      'Neurology & Neurosurgery',
      'Emergency & Trauma Center',
      'Oncology & Radiation Therapy',
      'Orthopedics & Sports Medicine',
      'Diagnostic Imaging & MRI',
      'ICU & Critical Care',
      'Pharmacy & Lab Services',
    ],
    doctors: [
      { id: 'dr-001', name: 'Dr. Eleanor Whitfield', specialty: 'Cardiology', initials: 'EW', accentColor: 'teal' },
      { id: 'dr-002', name: 'Dr. Marcus Chen', specialty: 'Neurology', initials: 'MC', accentColor: 'purple' },
      { id: 'dr-006', name: 'Dr. Sofia Andersson', specialty: 'Emergency Medicine', initials: 'SA', accentColor: 'emerald' },
    ],
    gallery: [
      { caption: 'Grand Atrium Lobby', gradient: 'linear-gradient(135deg, #0D9488 0%, #065F46 100%)' },
      { caption: 'State-of-the-Art ICU', gradient: 'linear-gradient(135deg, #1E3A5F 0%, #0D2137 100%)' },
      { caption: 'Patient Suite', gradient: 'linear-gradient(135deg, #44403C 0%, #1C1917 100%)' },
      { caption: 'Rooftop Garden', gradient: 'linear-gradient(135deg, #166534 0%, #052E16 100%)' },
    ],
    directions: 'Take the 6 train to 77th Street. Walk two blocks east on Park Avenue. The main entrance is on the corner of Park & 79th. Accessible via M1, M2, M3, M4 buses.',
    parking: 'Underground valet parking available ($15/visit for patients). Self-park garage at 1180 Park Ave. Two hours free validation with appointment.',
    nearbyLandmarks: [
      { name: 'Central Park', distance: '0.3 mi' },
      { name: 'Metropolitan Museum of Art', distance: '0.5 mi' },
      { name: 'Lenox Hill Station', distance: '0.2 mi' },
    ],
    stats: [
      { label: 'Beds', value: '200' },
      { label: 'Specialists', value: '45+' },
      { label: 'Surgeries/Year', value: '8,000+' },
      { label: 'Patient Rating', value: '4.9' },
    ],
    accentGradient: 'linear-gradient(135deg, #0D9488 0%, #14B8A6 100%)',
    badgeColor: 'bg-teal-500/15 text-teal-400 border-teal-500/25',
    established: 1991,
  },
  {
    id: 'westfield',
    name: 'Westfield Clinic',
    tagline: 'Precision Oncology Hub',
    description:
      'Dedicated to comprehensive cancer care, Westfield Clinic houses our cutting-edge immunotherapy labs, radiation suites, and multidisciplinary tumor boards under one roof.',
    address: '3400 Westfield Boulevard, Suite 200, Chicago, IL 60614',
    phone: '+1 (312) 555-0200',
    email: 'westfield@maidanhealth.com',
    coordinates: { lat: 41.9271, lng: -87.6438 },
    openingHours: [
      { day: 'Monday – Friday', hours: '8:00 AM – 7:00 PM' },
      { day: 'Saturday', hours: '9:00 AM – 3:00 PM' },
      { day: 'Sunday', hours: 'Closed' },
    ],
    services: [
      'Medical Oncology',
      'Radiation Therapy',
      'Immunotherapy Center',
      'Urology & Robotic Surgery',
      'Genetic Counseling',
      'Palliative Care',
      'Infusion Center',
      'Clinical Trials Unit',
    ],
    doctors: [
      { id: 'dr-004', name: 'Dr. Fatima Al-Rashidi', specialty: 'Oncology', initials: 'FA', accentColor: 'pink' },
      { id: 'dr-010', name: 'Dr. Maria Santos', specialty: 'Urology', initials: 'MS', accentColor: 'cyan' },
    ],
    gallery: [
      { caption: 'Healing Garden Courtyard', gradient: 'linear-gradient(135deg, #EC4899 0%, #831843 100%)' },
      { caption: 'Infusion Center', gradient: 'linear-gradient(135deg, #7C3AED 0%, #3B0764 100%)' },
      { caption: 'Consultation Lounge', gradient: 'linear-gradient(135deg, #D97706 0%, #78350F 100%)' },
      { caption: 'Linear Accelerator Suite', gradient: 'linear-gradient(135deg, #0284C7 0%, #0C4A6E 100%)' },
    ],
    directions: 'Located off Fullerton Avenue, 5 minutes from the Kennedy Expressway. CTA Brown Line to Fullerton station, then a 10-minute walk west.',
    parking: 'Free surface lot with 120 spaces. Covered parking in adjacent structure for $8/day. EV charging stations available.',
    nearbyLandmarks: [
      { name: 'Lincoln Park Zoo', distance: '0.8 mi' },
      { name: 'Fullerton CTA Station', distance: '0.6 mi' },
      { name: 'DePaul University', distance: '0.4 mi' },
    ],
    stats: [
      { label: 'Specialties', value: '8' },
      { label: 'Specialists', value: '12+' },
      { label: 'Treatments/Year', value: '3,500+' },
      { label: 'Patient Rating', value: '4.9' },
    ],
    accentGradient: 'linear-gradient(135deg, #EC4899 0%, #F472B6 100%)',
    badgeColor: 'bg-pink-500/15 text-pink-400 border-pink-500/25',
    established: 2003,
  },
  {
    id: 'north-ridge',
    name: 'North Ridge Hospital',
    tagline: 'Orthopedic Excellence',
    description:
      'Renowned for joint replacements and spine surgery, North Ridge Hospital features robotic-assisted surgical suites and a premier sports medicine rehabilitation center.',
    address: '780 Summit Drive, North Ridge, Boston, MA 02115',
    phone: '+1 (617) 555-0300',
    email: 'northridge@maidanhealth.com',
    coordinates: { lat: 42.3437, lng: -71.0966 },
    openingHours: [
      { day: 'Monday – Friday', hours: '7:30 AM – 8:00 PM' },
      { day: 'Saturday', hours: '8:00 AM – 5:00 PM' },
      { day: 'Sunday', hours: '10:00 AM – 3:00 PM' },
    ],
    services: [
      'Robotic Joint Replacement',
      'Spine Surgery Center',
      'Sports Medicine',
      'Physical Rehabilitation',
      'Pulmonology & Respiratory',
      'Pain Management',
      'Imaging & Diagnostics',
      'Outpatient Surgery',
    ],
    doctors: [
      { id: 'dr-003', name: 'Dr. Priya Kapoor', specialty: 'Orthopedics', initials: 'PK', accentColor: 'amber' },
      { id: 'dr-009', name: 'Dr. Alexandre Dubois', specialty: 'Pulmonology', initials: 'AD', accentColor: 'orange' },
    ],
    gallery: [
      { caption: 'Robotic Surgery Suite', gradient: 'linear-gradient(135deg, #D97706 0%, #78350F 100%)' },
      { caption: 'Rehabilitation Center', gradient: 'linear-gradient(135deg, #059669 0%, #064E3B 100%)' },
      { caption: 'Private Recovery Room', gradient: 'linear-gradient(135deg, #6366F1 0%, #312E81 100%)' },
      { caption: 'Hydrotherapy Pool', gradient: 'linear-gradient(135deg, #0EA5E9 0%, #0C4A6E 100%)' },
    ],
    directions: 'Exit I-93 at Storrow Drive, head west to Fenway. Take a right on Brookline Ave, then left on Summit Drive. The hospital is on your right.',
    parking: 'Covered parking garage with 250+ spots. Patient validation: first 3 hours free. Wheelchair-accessible drop-off at the front entrance.',
    nearbyLandmarks: [
      { name: 'Fenway Park', distance: '0.4 mi' },
      { name: 'Museum of Fine Arts', distance: '0.6 mi' },
      { name: 'Longwood Medical Area', distance: '0.3 mi' },
    ],
    stats: [
      { label: 'Beds', value: '120' },
      { label: 'Specialists', value: '18+' },
      { label: 'Surgeries/Year', value: '5,200+' },
      { label: 'Patient Rating', value: '4.8' },
    ],
    accentGradient: 'linear-gradient(135deg, #D97706 0%, #F59E0B 100%)',
    badgeColor: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
    established: 1998,
  },
  {
    id: 'lakeside',
    name: 'Lakeside Health Hub',
    tagline: 'Family & Pediatric Care',
    description:
      'A warm, family-friendly campus designed with children in mind. Lakeside houses our Level III NICU, pediatric emergency department, and adolescent wellness center.',
    address: '5500 Lakeshore Drive, Lakeside, San Francisco, CA 94121',
    phone: '+1 (415) 555-0400',
    email: 'lakeside@maidanhealth.com',
    coordinates: { lat: 37.7749, lng: -122.4964 },
    openingHours: [
      { day: 'Monday – Friday', hours: '7:00 AM – 8:00 PM' },
      { day: 'Saturday', hours: '8:00 AM – 6:00 PM' },
      { day: 'Sunday', hours: '9:00 AM – 5:00 PM' },
    ],
    services: [
      'Pediatrics & Neonatology',
      'Pediatric Emergency',
      'ENT & Audiology',
      'Adolescent Medicine',
      'Developmental Assessments',
      'Vaccinations & Wellness',
      'Child Psychology',
      'Family Medicine',
    ],
    doctors: [
      { id: 'dr-005', name: 'Dr. James Okafor', specialty: 'Pediatrics', initials: 'JO', accentColor: 'sky' },
      { id: 'dr-011', name: 'Dr. Henrik Johansson', specialty: 'ENT', initials: 'HJ', accentColor: 'violet' },
    ],
    gallery: [
      { caption: 'Colorful Pediatric Wing', gradient: 'linear-gradient(135deg, #0EA5E9 0%, #0C4A6E 100%)' },
      { caption: 'NICU Suite', gradient: 'linear-gradient(135deg, #8B5CF6 0%, #4C1D95 100%)' },
      { caption: 'Family Waiting Lounge', gradient: 'linear-gradient(135deg, #F97316 0%, #9A3412 100%)' },
      { caption: 'Outdoor Play Area', gradient: 'linear-gradient(135deg, #22C55E 0%, #14532D 100%)' },
    ],
    directions: 'Take Great Highway south to Lakeshore Drive. The campus is 2 blocks from Ocean Beach. Muni lines 18 & 31 stop directly in front.',
    parking: 'Free surface parking with 80 spaces. Additional overflow lot on weekends. Stroller-friendly accessible entrances on both sides.',
    nearbyLandmarks: [
      { name: 'Ocean Beach', distance: '0.2 mi' },
      { name: 'Golden Gate Park', distance: '0.5 mi' },
      { name: 'San Francisco Zoo', distance: '1.2 mi' },
    ],
    stats: [
      { label: 'NICU Beds', value: '32' },
      { label: 'Specialists', value: '14+' },
      { label: 'Patients/Year', value: '12,000+' },
      { label: 'Patient Rating', value: '4.8' },
    ],
    accentGradient: 'linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)',
    badgeColor: 'bg-sky-500/15 text-sky-400 border-sky-500/25',
    established: 2005,
  },
  {
    id: 'eastgate',
    name: 'Eastgate Specialty Center',
    tagline: 'Dermatology & Aesthetics',
    description:
      'A boutique outpatient center specializing in dermatology, cosmetic procedures, and AI-assisted diagnostics. Where cutting-edge technology meets personalized care.',
    address: '2100 East Gate Plaza, Suite 500, Miami, FL 33131',
    phone: '+1 (305) 555-0500',
    email: 'eastgate@maidanhealth.com',
    coordinates: { lat: 25.7617, lng: -80.1918 },
    openingHours: [
      { day: 'Monday – Friday', hours: '9:00 AM – 6:00 PM' },
      { day: 'Saturday', hours: '10:00 AM – 4:00 PM' },
      { day: 'Sunday', hours: 'Closed' },
    ],
    services: [
      'Medical Dermatology',
      'Cosmetic Dermatology',
      'Mohs Surgery',
      'AI Skin Screening',
      'Laser Treatments',
      'Allergy Testing',
      'Aesthetic Consultations',
      'Clinical Trials',
    ],
    doctors: [
      { id: 'dr-007', name: 'Dr. Raj Mehta', specialty: 'Dermatology', initials: 'RM', accentColor: 'rose' },
    ],
    gallery: [
      { caption: 'Modern Reception', gradient: 'linear-gradient(135deg, #F43F5E 0%, #881337 100%)' },
      { caption: 'Laser Treatment Suite', gradient: 'linear-gradient(135deg, #A855F7 0%, #581C87 100%)' },
      { caption: 'Consultation Room', gradient: 'linear-gradient(135deg, #14B8A6 0%, #134E4A 100%)' },
      { caption: 'AI Diagnostics Lab', gradient: 'linear-gradient(135deg, #3B82F6 0%, #1E3A8A 100%)' },
    ],
    directions: 'Located in Brickell Financial District. Take Metrorail to Brickell Station, walk 5 minutes east. I-95 Exit 1A, head east on SW 7th Street.',
    parking: 'Complimentary valet parking for all patients. Building garage available at $5/hour. Street metered parking on East Gate Plaza.',
    nearbyLandmarks: [
      { name: 'Brickell City Centre', distance: '0.3 mi' },
      { name: 'Biscayne Bay', distance: '0.4 mi' },
      { name: 'Brickell Metrorail', distance: '0.3 mi' },
    ],
    stats: [
      { label: 'Procedures', value: '6,000+' },
      { label: 'Specialists', value: '6+' },
      { label: 'Satisfaction', value: '98%' },
      { label: 'Patient Rating', value: '4.8' },
    ],
    accentGradient: 'linear-gradient(135deg, #F43F5E 0%, #FB7185 100%)',
    badgeColor: 'bg-rose-500/15 text-rose-400 border-rose-500/25',
    established: 2012,
  },
  {
    id: 'south-valley',
    name: 'South Valley Campus',
    tagline: 'Gastro & Digestive Health',
    description:
      'A state-of-the-art digestive health campus featuring AI-assisted endoscopy suites, a microbiome research lab, and comprehensive hepatology services.',
    address: '9200 Valley Parkway, South Valley, Austin, TX 78701',
    phone: '+1 (512) 555-0600',
    email: 'southvalley@maidanhealth.com',
    coordinates: { lat: 30.2672, lng: -97.7431 },
    openingHours: [
      { day: 'Monday – Friday', hours: '7:00 AM – 7:00 PM' },
      { day: 'Saturday', hours: '8:00 AM – 4:00 PM' },
      { day: 'Sunday', hours: 'Closed' },
    ],
    services: [
      'Advanced Endoscopy',
      'Hepatology Center',
      'IBD Management',
      'Microbiome Lab',
      'Nutrition Counseling',
      'Liver Transplant Evaluation',
      'Motility Testing',
      'GI Pathology Lab',
    ],
    doctors: [
      { id: 'dr-008', name: 'Dr. Olivia Nakamura', specialty: 'Gastroenterology', initials: 'ON', accentColor: 'indigo' },
    ],
    gallery: [
      { caption: 'Endoscopy Suite', gradient: 'linear-gradient(135deg, #6366F1 0%, #312E81 100%)' },
      { caption: 'Research Laboratory', gradient: 'linear-gradient(135deg, #0D9488 0%, #134E4A 100%)' },
      { caption: 'Patient Lounge', gradient: 'linear-gradient(135deg, #A855F7 0%, #581C87 100%)' },
      { caption: 'Campus Exterior', gradient: 'linear-gradient(135deg, #EA580C 0%, #7C2D12 100%)' },
    ],
    directions: 'Take I-35 south to exit 233, head west on Valley Parkway. The campus is on the left past the second traffic light. CapMetro Route 10 stops at the entrance.',
    parking: 'Large free parking lot with 200+ spaces. Designated patient drop-off zone. ADA-compliant accessible parking near all entrances.',
    nearbyLandmarks: [
      { name: 'Zilker Park', distance: '1.5 mi' },
      { name: 'Barton Springs', distance: '2.0 mi' },
      { name: 'South Congress Ave', distance: '0.8 mi' },
    ],
    stats: [
      { label: 'Procedures/Year', value: '4,500+' },
      { label: 'Specialists', value: '8+' },
      { label: 'Research Papers', value: '30+' },
      { label: 'Patient Rating', value: '4.9' },
    ],
    accentGradient: 'linear-gradient(135deg, #6366F1 0%, #818CF8 100%)',
    badgeColor: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/25',
    established: 2010,
  },
  {
    id: 'central',
    name: 'Central Diagnostics',
    tagline: 'Vision & Eye Care',
    description:
      'Our specialized eye care center offers comprehensive ophthalmological services from routine exams to complex retinal surgery, featuring the latest diagnostic and laser technology.',
    address: '4700 Central Avenue, Suite 100, Seattle, WA 98101',
    phone: '+1 (206) 555-0700',
    email: 'central@maidanhealth.com',
    coordinates: { lat: 47.6062, lng: -122.3321 },
    openingHours: [
      { day: 'Monday – Friday', hours: '8:00 AM – 6:00 PM' },
      { day: 'Saturday', hours: '9:00 AM – 2:00 PM' },
      { day: 'Sunday', hours: 'Closed' },
    ],
    services: [
      'LASIK & Refractive Surgery',
      'Retinal Surgery',
      'Corneal Transplantation',
      'Glaucoma Treatment',
      'Pediatric Ophthalmology',
      'Optical Shop',
      'Contact Lens Fitting',
      'Gene Therapy Research',
    ],
    doctors: [
      { id: 'dr-012', name: 'Dr. Aisha Patel', specialty: 'Ophthalmology', initials: 'AP', accentColor: 'lime' },
    ],
    gallery: [
      { caption: 'LASIK Suite', gradient: 'linear-gradient(135deg, #84CC16 0%, #3F6212 100%)' },
      { caption: 'Diagnostic Imaging', gradient: 'linear-gradient(135deg, #06B6D4 0%, #164E63 100%)' },
      { caption: 'Patient Consultation', gradient: 'linear-gradient(135deg, #F59E0B 0%, #78350F 100%)' },
      { caption: 'Optical Boutique', gradient: 'linear-gradient(135deg, #8B5CF6 0%, #4C1D95 100%)' },
    ],
    directions: 'Located on Central Avenue between 4th & 5th. Take the Light Rail to University Street Station, walk 3 blocks north. Bus routes 10, 12, 40 stop nearby.',
    parking: 'Underground garage: 2 hours free with validation. Street parking available on Central Ave (metered). Ride-share drop-off zone at lobby entrance.',
    nearbyLandmarks: [
      { name: 'Pike Place Market', distance: '0.7 mi' },
      { name: 'Seattle Art Museum', distance: '0.3 mi' },
      { name: 'University St Station', distance: '0.2 mi' },
    ],
    stats: [
      { label: 'LASIK Surgeries', value: '2,000+' },
      { label: 'Specialists', value: '5+' },
      { label: 'Satisfaction', value: '99%' },
      { label: 'Patient Rating', value: '4.9' },
    ],
    accentGradient: 'linear-gradient(135deg, #84CC16 0%, #A3E635 100%)',
    badgeColor: 'bg-lime-500/15 text-lime-400 border-lime-500/25',
    established: 2015,
  },
];


export const getBranchesData = (lang: string) => lang === "ar" ? branchesDataAr : branchesDataEn;
