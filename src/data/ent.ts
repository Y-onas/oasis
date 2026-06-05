import doc1 from "@/assets/Dr Addis Asfaw.jpg";
import doc2 from "@/assets/Dr Alemayehu eshet.jpg";
import doc3 from "@/assets/Dr Assaye Nibret.jpg";
import doc4 from "@/assets/Dr Bisrat Getachew.jpg";
import doc5 from "@/assets/Dr Oliyad Tarekegn.jpg";
import doc6 from "@/assets/Dr Samson Dires.jpg";
import doc7 from "@/assets/Dr Wale Limenih.jpg";

export type Doctor = {
  id: string;
  name: string;
  title: string;
  secondaryTitle?: string;
  location: "Addis Ababa, Ethiopia";
  photo: string;
  bio: string;
  areasOfFocus: string[];
  specialtyGroups: string[];
  departments?: string[];
  languages?: string[];
  procedures?: string[];
  interests?: string[];
  education?: Array<{
    year: string;
    degree: string;
    institution: string;
  }>;
  certifications?: Array<{
    year: string;
    title: string;
    institution: string;
  }>;
  awards?: Array<{
    year: string;
    title: string;
    organization: string;
  }>;
  memberships?: Array<{
    year: string;
    organization: string;
  }>;
};

export const conditions: string[] = [
  "Adenotonsillar disease",
  "Aerodigestive disorder",
  "Airway obstruction",
  "Aspirin-exacerbated respiratory disease (Samter's triad)",
  "Choanal atresia",
  "Congenital neck anomalies",
  "Deviated septum",
  "Eosinophilic chronic rhinosinusitis",
  "Eustachian tube dysfunction",
  "External ear problems",
  "Facial fracture",
  "Facial injury",
  "Foreign body aspiration",
  "Head and neck cancers",
  "Hearing loss",
  "Hypopharyngeal cancer",
  "Leukoplakia",
  "Meniere's disease",
  "Middle ear disease",
  "Middle ear tumors",
  "Mouth cancer",
  "Mouth tumors",
  "Nasal and paranasal tumors",
  "Nasal cancer",
  "Nasal obstruction",
  "Nasal polyps",
  "Neck metastasis",
  "Obstructive sleep apnea",
  "Parotid tumors",
  "Pediatric head masses",
  "Pediatric nasal masses",
  "Pediatric neck masses",
  "Pediatric obstructive sleep apnea",
  "Pediatric sinus disease",
  "Recurrent ear infections",
  "Ruptured eardrum (perforated eardrum)",
  "Saccular cysts",
  "Salivary gland tumors",
  "Scars",
  "Sleep apnea",
  "Snoring",
  "Stridor",
  "Thyroid cancer",
  "Tongue cancer",
  "Tonsil cancer",
  "Velopharyngeal insufficiency",
  "Vocal cord cysts",
  "Vocal cord nodules",
  "Vocal cord paralysis",
  "Vocal cord polyps",
];

export const procedures: string[] = [
  "Acoustic immittance testing",
  "Adenoidectomy",
  "Adenotonsillectomy",
  "Airway reconstruction",
  "Antral wash",
  "Atticotomy",
  "Audiometry",
  "Aural toileting",
  "Balloon sinuplasty",
  "Branchial sinus surgery",
  "Buccal mass excision",
  "Choanal atresia repair",
  "Closed nasal bone reduction",
  "Direct laryngoscopy",
  "Direct laryngoscopy with biopsy",
  "Ear irrigation",
  "Ear reconstruction",
  "Endoscopic inferior turbinate reduction",
  "Endoscopic nasal biopsy",
  "Endoscopic sinus surgery",
  "Epistaxis anterior cauterization",
  "External nasal mass excision",
  "Facial reconstruction",
  "Foreign body removal",
  "Functional endoscopic sinus surgery",
  "Grommet insertion",
  "Head-neck lesion excision",
  "Hearing test",
  "Hemithyroidectomy",
  "Keloid excision",
  "Laryngeal nodule excision",
  "Laryngeal papilloma debridement",
  "Laryngeal polyp excision",
  "Laryngoscopy",
  "Lip lesion excision",
  "Mastoidectomy",
  "Microlaryngoscopy",
  "Middle ear exploration",
  "Middle ear reconstruction",
  "Myringoplasty",
  "Myringotomy with tube placement",
  "Nasal cavity punch biopsy",
  "Nasal endoscopy",
  "Nasal foreign body removal",
  "Nasal hemangioma excision",
  "Nasal mass excision",
  "Nasal packing",
  "Nasal polypectomy",
  "Nasal septal reconstruction",
  "Nasal tip correction",
  "Nasolabial cyst/mass excision",
  "Neck abscess drainage",
  "Neck dissection",
  "Nose reconstruction",
  "Open nasal bone reduction",
  "Oral cavity punch biopsy",
  "Oropharyngeal mass excision",
  "Ossicular chain reconstruction",
  "Otoplasty",
  "Palatal mass excision",
  "Parathyroidectomy",
  "Parapharyngeal abscess drainage",
  "Parotidectomy",
  "Parotidectomy with neck dissection",
  "Partial glossectomy",
  "Pediatric tracheostomy",
  "Peritonsillar abscess drainage",
  "Plunging ranula excision",
  "Ranula excision",
  "Retropharyngeal abscess drainage",
  "Rhinoplasty",
  "Scar revision",
  "Septal mass excision",
  "Septal perforation closure",
  "Septoplasty",
  "Septo-rhinoplasty",
  "Sinus surgery",
  "Sleep apnea surgery",
  "Soft palate mass excision",
  "Stapedectomy",
  "Sublingual glands excision",
  "Submandibular mass excision",
  "Superficial parotidectomy",
  "Throat foreign body removal",
  "Thyroglossal duct cyst excision",
  "Thyroidectomy",
  "Tinnitus assessment",
  "Tongue mass excision",
  "Tongue tie release",
  "Tonsillectomy",
  "Tonsillectomy and adenoidectomy",
  "Tracheocutaneous fistula closure",
  "Tracheostomy",
  "Turbinate surgery",
  "Tympanometry",
  "Tympanoplasty",
  "Tympanoplasty with ossicular replacement",
  "Tympanostomy tubes",
  "Uvulectomy",
  "Uvulopalatopharyngoplasty",
  "Ventilation tube removal",
  "Vocal cord lateralization",
  "Vocal cords medialization",
  "Wax removal",
];

export const specialtyGroups = [
  {
    slug: "otology-neurotology",
    name: "Otology and Neurotology",
    description: "Surgical and medical care for complex ear, hearing and balance disorders.",
  },
  {
    slug: "skull-base",
    name: "Comprehensive Skull Base Clinic",
    description: "Multidisciplinary care for tumors and disorders at the base of the skull.",
  },
  {
    slug: "head-neck-oncology",
    name: "Head and Neck Oncology",
    description: "Diagnosis and treatment of cancers of the mouth, throat, larynx and thyroid.",
  },
  {
    slug: "rhinology-sinus",
    name: "Rhinology and Sinus Surgery",
    description: "Advanced endoscopic care for chronic sinus disease and nasal disorders.",
  },
  {
    slug: "laryngology-voice",
    name: "Laryngology and Voice Center",
    description: "Specialized care for voice, airway and swallowing disorders.",
  },
  {
    slug: "pediatric-ent",
    name: "Pediatric Otolaryngology",
    description: "Comprehensive ENT care for infants, children and adolescents.",
  },
  {
    slug: "facial-plastic",
    name: "Facial Plastic and Reconstructive Surgery",
    description: "Reconstructive and cosmetic procedures of the face, head and neck.",
  },
  {
    slug: "sleep-snoring",
    name: "Sleep Surgery and Snoring Clinic",
    description: "Evaluation and surgical management of obstructive sleep apnea.",
  },
] as const;

export const doctors: Doctor[] = [
  {
    id: "addis-asfaw",
    name: "Dr. Addis Asfaw",
    title: "Otolaryngologist",
    location: "Addis Ababa, Ethiopia",
    photo: doc1,
    bio: "Dr. Addis Asfaw is a board-certified otolaryngologist at Oasis ENT Center. He specializes in comprehensive ear, nose, and throat care with expertise in advanced ENT procedures.",
    areasOfFocus: [
      "Endoscopic sinus surgery", "Nasal endoscopy", "Septoplasty", "Turbinate surgery",
      "Tonsillectomy and adenoidectomy", "Thyroidectomy", "Neck dissection",
      "Chronic sinusitis", "Nasal polyps", "Deviated septum", "Sleep apnea",
    ],
    specialtyGroups: ["rhinology-sinus", "head-neck-oncology"],
  },
  {
    id: "alemayehu-eshet",
    name: "Dr. Alemayehu Eshet Chekolo",
    title: "Otorhinolaryngologist, Head and Neck Surgeon (Assistant Professor)",
    location: "Addis Ababa, Ethiopia",
    photo: doc2,
    bio: "An otorhinolaryngologist with a solid foundation in a broad range of ENT procedures, a strong commitment to research, and a passion for community-focused initiatives and charitable outreach. Over the years, Dr. Alemayehu has developed and refined his skills in advanced ENT procedures, including endoscopic sinus surgery, otologic microsurgery, major head and neck surgeries, reconstruction and cosmetic procedures, and airway management. These have been complemented by his active involvement in community health programs, where he has delivered essential ENT care in underserved areas and participated in numerous charity medical missions. These experiences have reinforced his belief in the importance of making specialized care accessible to all. In addition to clinical practice, he maintains a strong interest in research, particularly in areas that intersect with public health and innovation in surgical techniques.",
    departments: [
      "OASIS ENT Surgical Center",
      "W/ro Sehin General Hospital, Dessie"
    ],
    specialtyGroups: ["rhinology-sinus", "otology-neurotology", "facial-plastic", "head-neck-oncology"],
    languages: ["Amharic", "English"],
    procedures: [
      "Endoscopic sinus surgery",
      "Tympanoplasty",
      "Otologic microsurgery",
      "Head and neck surgeries",
      "Facial reconstruction and cosmetic procedures",
      "Airway management",
      "Rhinoplasty",
      "Septoplasty"
    ],
    interests: [
      "Laryngology",
      "Rhinology",
      "Otology",
      "Facial plastics",
      "Community health programs",
      "Research in public health and surgical innovation"
    ],
    areasOfFocus: [
      "Endoscopic sinus surgery",
      "Otologic microsurgery",
      "Head and neck surgeries",
      "Facial reconstruction and cosmetic procedures",
      "Airway management",
      "Tympanoplasty",
      "Minimally invasive ENT techniques"
    ],
    education: [
      {
        year: "2018-2021",
        degree: "Post Graduate Certificate in Otorhinolaryngology, Head and Neck Surgery",
        institution: "Addis Ababa University, Addis Ababa, Ethiopia"
      },
      {
        year: "2010-2016",
        degree: "Doctor of Medicine (M.D.)",
        institution: "University of Gondar, Gondar, Ethiopia"
      }
    ],
    certifications: [
      {
        year: "2016",
        title: "Scientific Writing and Statistical Analysis Training",
        institution: "Wollo University"
      },
      {
        year: "2019",
        title: "Certificate of Participation - Annual Conference",
        institution: "Ethiopian Otology Association"
      }
    ],
    experience: [
      {
        year: "2022-2023",
        position: "Assistant Professor – Otorhinolaryngology & Head and Neck Surgery",
        institution: "Wollo University, Dessie Campus, Teaching Hospital",
        description: "Provided academic instruction and clinical training to undergraduate and postgraduate medical students. Performed a wide range of ENT and head and neck surgical procedures. Participated in research activities, curriculum development, and interdisciplinary case discussions. Actively involved in patient care, surgical mentorship, and departmental academic programs."
      },
      {
        year: "2022-2024",
        position: "Otorhinolaryngologist & Head and Neck Surgeon",
        institution: "W/ro Sehin General Hospital, Dessie",
        description: "Diagnosed and managed complex ENT cases collaborating with multiple departments, including oncology and neurology. Provided post-surgery follow-ups and patient education, ensuring optimal recovery outcomes."
      },
      {
        year: "2017-2018",
        position: "General Practitioner and Lecturer",
        institution: "Wollo University, Dessie Campus, Teaching Hospital",
        description: "Provided general medical care and medical education to students."
      }
    ],
    awards: [
      {
        year: "2020",
        title: "Certificate of Recognition for performing 17 Tympanoplasty Type 1 procedures under supervision",
        organization: "Eardrop Foundation, St Luke Catholic Hospital and Atat Hospital"
      },
      {
        year: "2022",
        title: "Certificate of Recognition for Volunteer Work and Financial Support",
        organization: "Firew Charity Association, Dessie"
      }
    ],
    volunteerWork: [
      {
        year: "2014-2016",
        role: "Founder and Former President",
        organization: "Agape Charity Association, Gondar",
        description: "Focused mainly on elderly people: built houses for about 100 people, delivered clothing and educational materials for children, provided health checkups for underserved population"
      }
    ],
    contact: {
      email: "alemayehueshet19@gmail.com",
      phone: "+251-911-767-380",
      linkedin: "linkedin.com/in/Alemayehu-Eshet"
    }
  },
  {
    id: "assaye-nibret",
    name: "Dr. Assaye Nibret",
    title: "Otolaryngologist",
    location: "Addis Ababa, Ethiopia",
    photo: doc3,
    bio: "Dr. Assaye Nibret specializes in otolaryngology with a focus on pediatric and adult ENT conditions at Oasis ENT Center.",
    areasOfFocus: [
      "Pediatric ENT", "Adenotonsillectomy", "Tympanostomy tubes", "Airway reconstruction",
      "Laryngoscopy", "Tracheostomy", "Pediatric sinus disease", "Recurrent ear infections",
      "Pediatric obstructive sleep apnea",
    ],
    specialtyGroups: ["pediatric-ent", "laryngology-voice"],
  },
  {
    id: "bisrat-getachew",
    name: "Dr. Bisrat Getachew",
    title: "Otolaryngologist",
    location: "Addis Ababa, Ethiopia",
    photo: doc4,
    bio: "Dr. Bisrat Getachew is a skilled otolaryngologist providing advanced surgical and medical care for ENT conditions at Oasis ENT Center.",
    areasOfFocus: [
      "Head and neck surgery", "Thyroidectomy", "Parathyroidectomy", "Parotidectomy",
      "Neck dissection", "Salivary gland tumors", "Thyroid cancer", "Head and neck cancers",
      "Facial reconstruction",
    ],
    specialtyGroups: ["head-neck-oncology", "facial-plastic"],
  },
  {
    id: "oliyad-tarekegn",
    name: "Dr. Oliyad Tarekegn",
    title: "Otolaryngologist",
    location: "Addis Ababa, Ethiopia",
    photo: doc5,
    bio: "Dr. Oliyad Tarekegn is a highly skilled otolaryngologist specializing in otology, neurotology, and skull base surgery. As a hearing implant specialist and member of the Med-EL cochlear implant team, Dr. Tarekegn provides advanced care for complex ear disorders and hearing restoration at Oasis ENT Center and Black Lion Specialized Hospital.",
    departments: [
      "Otolaryngology (ENT) Head and Neck Surgery - Black Lion Specialized Hospital",
      "OASIS ENT Surgical Center"
    ],
    specialtyGroups: ["otology-neurotology", "skull-base"],
    languages: ["Amharic", "English", "Afan Oromo"],
    procedures: [
      "Tympanoplasty",
      "Mastoidectomy",
      "Thyroidectomy",
      "Functional endoscopic sinus surgery",
      "Adenotonsillectomy",
      "Laryngeal surgery"
    ],
    interests: [
      "Otology",
      "Neurotology",
      "Skull base surgery"
    ],
    areasOfFocus: [
      "Cochlear implants and hearing restoration",
      "Complex ear surgery",
      "Tympanoplasty and mastoidectomy",
      "Skull base surgery",
      "Functional endoscopic sinus surgery",
      "Thyroid surgery",
      "Laryngeal disorders"
    ],
    education: [
      {
        year: "2015-2019",
        degree: "Specialization in Otorhinolaryngology Head and Neck Surgery",
        institution: "Addis Ababa University, Tikur Anbesa Specialized Hospital"
      },
      {
        year: "2008-2012",
        degree: "Doctor of Medicine (M.D.)",
        institution: "Jimma University, School of Medicine"
      }
    ],
    certifications: [
      {
        year: "2019",
        title: "Specialty Certificate in Otorhinolaryngology Head and Neck Surgery",
        institution: "Addis Ababa University"
      },
      {
        year: "2025",
        title: "Hearing Implant Specialist",
        institution: "Med-EL Academy"
      }
    ],
    awards: [
      {
        year: "2022",
        title: "Letter of Appreciation for Voluntary Service",
        organization: "Dire Dawa Health Bureau"
      },
      {
        year: "2025",
        title: "OMI Fellow",
        organization: "Open Medical Institute"
      },
      {
        year: "2025",
        title: "Letter of Appreciation",
        organization: "Graduating Class Residents"
      }
    ],
    memberships: [
      {
        year: "2023-Present",
        organization: "Society of Otorhinolaryngology Head and Neck Surgery - Ethiopia"
      },
      {
        year: "2024-Present",
        organization: "African Otologic Society"
      },
      {
        year: "2025-Present",
        organization: "Fellow of Open Medical Institute, Salzburg"
      }
    ]
  },
  {
    id: "samson-dires",
    name: "Dr. Samson Dires",
    title: "Otolaryngologist",
    location: "Addis Ababa, Ethiopia",
    photo: doc6,
    bio: "Dr. Samson Dires is an otolaryngologist specializing in ear disorders and hearing restoration at Oasis ENT Center.",
    areasOfFocus: [
      "Tympanoplasty", "Mastoidectomy", "Stapedectomy", "Ossicular chain reconstruction",
      "Middle ear reconstruction", "Myringoplasty", "Hearing loss", "Meniere's disease",
      "Tinnitus assessment", "Ear infections",
    ],
    specialtyGroups: ["otology-neurotology"],
  },
  {
    id: "wale-limenih",
    name: "Dr. Wale Limenih",
    title: "Otolaryngologist",
    location: "Addis Ababa, Ethiopia",
    photo: doc7,
    bio: "Dr. Wale Limenih provides comprehensive ENT care with a focus on sleep disorders and airway management at Oasis ENT Center.",
    areasOfFocus: [
      "Sleep apnea surgery", "Uvulopalatopharyngoplasty", "Tonsillectomy and adenoidectomy",
      "Obstructive sleep apnea", "Snoring", "Tracheostomy", "Laryngoscopy",
      "Airway obstruction", "Pediatric obstructive sleep apnea",
    ],
    specialtyGroups: ["sleep-snoring", "laryngology-voice"],
  },
];

export const locations = [
  {
    state: "Addis Ababa",
    address: "EPHA Building, 2nd Floor",
    city: "Opposite Kebena Gas Station",
    zip: "Addis Ababa, Ethiopia",
    phone: "+251 940 671 111",
  },
];

export const navSections = [
  { to: "/ent/overview", label: "Overview" },
  { to: "/ent/tests-procedures", label: "Tests & procedures" },
  { to: "/ent/conditions", label: "Conditions treated" },
  { to: "/ent/doctors", label: "Doctors" },
  { to: "/ent/specialty-groups", label: "Specialty groups" },
] as const;

export const moreSections = [
  { to: "/ent/clinical-trials", label: "Clinical trials" },
  { to: "/ent/research", label: "Research" },
  { to: "/ent/patient-stories", label: "Patient stories" },
  { to: "/ent/costs-insurance", label: "Costs & insurance" },
  { to: "/ent/news", label: "News from Oasis ENT" },
] as const;