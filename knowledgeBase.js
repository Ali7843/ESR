// BICSL Knowledge Base - Extracted from Training Guide 2023 Version 2.1

export const knowledgeBase = {
  handHygiene: {
    definition: "Clean hands are the single most important way in preventing spread of diseases and reducing the incidence of health care associated infections.",
    types: [
      {
        name: "Alcohol-based hand rub",
        preferred: true,
        duration: "20-30 seconds",
        advantages: [
          "More effective than soap at killing potentially deadly germs on hands",
          "Requires less time",
          "More accessible than handwashing sinks",
          "Reduces bacterial counts on hands",
          "Produces less irritation and dryness than soap and water"
        ]
      },
      {
        name: "Hand washing with soap and water",
        duration: "40-60 seconds",
        mandatory: [
          "When hands are visibly soiled",
          "When caring for patients known or suspected to have Spore-Forming Pathogens such as Clostridium Difficile"
        ]
      },
      {
        name: "Surgical hand scrub",
        duration: "Extended procedure"
      }
    ],
    fiveMoments: [
      {
        moment: 1,
        title: "Before touching the patient",
        why: "To protect the patient against colonization and, in some cases, against exogenous infection, by harmful germs carried on your hands",
        when: "Clean your hands before touching a patient when approaching him/her",
        examples: [
          "Before assisting a patient in personal care activities: to move, to take a bath, to eat, to get dressed",
          "Before delivering care and other non-invasive treatment: applying oxygen mask, giving a massage",
          "Before performing a physical non-invasive examination: taking pulse, blood pressure, chest auscultation, recording ECG"
        ]
      },
      {
        moment: 2,
        title: "Before clean/aseptic procedures",
        why: "To protect the patient against infection with harmful germs, including his/her own germs, entering his/her body",
        when: "Clean your hands immediately before accessing a critical site with infectious risk for the patient",
        examples: [
          "Before dressing a wound",
          "Before inserting an invasive medical device (nasal cannula, nasogastric tube, endotracheal tube, urinary probe, percutaneous catheter, drainage)"
        ]
      },
      {
        moment: 3,
        title: "After body fluid exposure/risk",
        why: "To protect you from colonization or infection with patient's harmful germs and to protect the health-care environment from germ spread",
        when: "Clean your hands as soon as the task involving an exposure risk to body fluids has ended (and after glove removal)",
        examples: [
          "After contact with a mucous membrane and non-intact skin",
          "After a percutaneous injection or puncture",
          "After inserting an invasive medical device",
          "After removing an invasive medical device",
          "After removing any form of material offering protection"
        ]
      },
      {
        moment: 4,
        title: "After touching a patient",
        why: "To protect you from colonization with patient germs and to protect the health-care environment from germ spread",
        when: "Clean your hands when leaving the patient's side, after having touched the patient",
        examples: [
          "After shaking hands, stroking a child's forehead",
          "After assisting the patient in personal care activities",
          "After delivering care and other non-invasive treatment",
          "After performing a physical non-invasive examination"
        ]
      },
      {
        moment: 5,
        title: "After touching patient surroundings",
        why: "To protect you from colonization with patient germs that may be present on surfaces/objects in patient surroundings and to protect the health-care environment against germ spread",
        when: "Clean your hands after touching any object or furniture when leaving the patient surroundings, without having touched the patient",
        examples: [
          "After an activity involving physical contact with the patients' immediate environment",
          "After a care activity: adjusting perfusion speed, clearing a monitoring alarm",
          "After other contacts with surfaces or inanimate objects"
        ]
      }
    ],
    otherOpportunities: [
      "Moving from a contaminated body site to another body site during care of the same patient",
      "Before start and finishing work shift",
      "Before entering and leaving patient room",
      "Before applying or removing Personal Protective Equipment (PPE)",
      "After handling contaminated waste",
      "When preparing or handling food, drinks or medication for patient",
      "Whenever hands are visibly soiled"
    ],
    technique: {
      alcoholBased: [
        "Fill the palm of your hand with sanitizer covering the entire surface",
        "Rub palms together",
        "Rub the back of your left hand with your right hand, interlacing fingers, then vice versa",
        "Rub the palms of your hands together, interlacing fingers",
        "Backs of fingers with opposing palms, fingers interlocked",
        "Rotational rubbing of left thumb, then right",
        "Rotational rubbing, backwards and forwards with clasped fingers of right hand in left palm and vice versa",
        "Your hands are clean once they are dry"
      ],
      soapAndWater: [
        "Wet hands with water",
        "Apply enough soap to cover all hand surfaces",
        "Rub hands palm to palm",
        "Right palm over left dorsum with interlaced fingers and vice versa",
        "Palm to palm with fingers interlaced",
        "Backs of fingers to opposing palms with fingers interlocked",
        "Rotational rubbing of left thumb clasped in right palm and vice versa",
        "Rotational rubbing, backwards and forwards with clasped fingers of right hand in left palm and vice versa",
        "Rinse hands with water",
        "Dry hands thoroughly with a single use towel",
        "Use towel to turn off faucet",
        "Your hands are now safe"
      ]
    },
    requirements: [
      "Fingernails should be kept short",
      "Artificial nails or nail enhancements should be avoided",
      "Wrist and hand jewelry should be avoided",
      "Cuts and abrasions should be covered with a waterproof dressing"
    ]
  },

  ppe: {
    definition: "Specialized clothing or equipment worn by an employee for protection against infectious materials",
    types: {
      gowns: {
        indications: [
          "Protect from the contamination of clothing with potentially infectious material",
          "Should be worn as part of Standards Precautions or Contact Precautions"
        ],
        types: [
          "Clean/Isolation gown: used for isolation",
          "Sterile gown: used for performing invasive procedures, such as inserting a central line"
        ]
      },
      surgicalMask: {
        indications: [
          "Protect nose and mouth from exposure to respiratory secretions and sprays of blood or body fluids",
          "Should be worn as part of Standard Precautions or Droplet Precautions"
        ]
      },
      n95Respirator: {
        indications: [
          "Reduce the wearer's exposure to airborne particles, from small particle aerosols to large droplets",
          "Filter out at least 95% of very small (0.3 micron) particles",
          "Should be worn as part of Airborne Precautions"
        ],
        requirements: [
          "Fit testing must be done before using a respirator in the workplace",
          "Achieving an adequate seal to the face is essential",
          "Conduct a user seal check each time the respirator is used",
          "Medical evaluation required before use"
        ],
        sealCheck: "A simple procedure intended to help the wearer verify that he/she has properly put on the respirator. The wearer should forcefully inhale and exhale several times. The respirator should collapse slightly upon inhaling and expand upon exhaling.",
        generalInstructions: [
          "Clean hands with soap and water or an alcohol-based hand sanitizer before and after touching or adjusting the respirator",
          "Discard N95 respirators following use during aerosol generating procedures",
          "Discard N95 respirators contaminated with blood, respiratory or nasal secretions, or other bodily fluids from patients",
          "Discard N95 respirators following close contact with, or exit from, the care area of any patient co-infected with an infectious disease requiring contact precautions",
          "Consider use a disposable face shield over an N95 respirator"
        ]
      },
      eyeProtection: {
        goggles: "Protect only eyes from splashes of blood or body fluids",
        faceShields: "Protect face, nose, mouth, and eyes when there is a risk of exposure to splashes and body fluids",
        instructions: [
          "Eye protection should be removed and reprocessed if it becomes visibly soiled or difficult to see through",
          "If a disposable face shield is reprocessed, it should be dedicated to one HCW",
          "Eye protection should be discarded if damaged",
          "HCW should take care not to touch their eye protection"
        ]
      },
      gloves: {
        types: [
          "Sterile: Mostly used for surgery, disposable, sterile, and individually wrapped items",
          "Non-sterile: Disposable single use gloves, usually not individually wrapped"
        ],
        note: "Powdered medical gloves should not be used because these products present an unreasonable and substantial risk of illness or injury to health care providers, patients, and other individuals who are exposed to them"
      }
    }
  },

  spillKit: {
    causes: [
      "Accidental drops or spills of blood, body fluids, or specimens",
      "Equipment malfunction",
      "Improper handling of biological materials"
    ],
    types: [
      "Small spill kit (for spills less than 10ml)",
      "Large spill kit (for spills greater than 10ml)"
    ],
    components: [
      "Absorbent materials",
      "Disinfectants (appropriate concentration)",
      "Personal protective equipment",
      "Disposal bags",
      "Instructions for use",
      "Spill control materials"
    ],
    managementProcess: [
      "Ensure personal safety first",
      "Wear appropriate PPE (gloves, gown, eye protection)",
      "Contain the spill to prevent spread",
      "Apply absorbent material to the spill",
      "Apply disinfectant according to instructions",
      "Allow appropriate contact time for disinfectant",
      "Clean and disinfect the area thoroughly",
      "Dispose of all materials in appropriate waste containers",
      "Remove PPE properly",
      "Perform hand hygiene",
      "Document the incident if required"
    ]
  },

  needleStickInjury: {
    definition: "Accidental puncture wounds caused by needles or other sharp medical instruments",
    causes: [
      "Recapping needles",
      "Improper disposal of sharps",
      "Overfilled sharps containers",
      "Inappropriate handling of contaminated sharps",
      "Equipment failure",
      "Patient movement during procedures"
    ],
    immediateManagement: [
      "Wash the wound immediately with soap and water",
      "Apply antiseptic to the wound",
      "Allow the wound to bleed freely for a short time",
      "Apply pressure to control bleeding if necessary",
      "Cover the wound with a waterproof dressing",
      "Report the incident immediately to supervisor",
      "Seek immediate medical evaluation",
      "Follow post-exposure prophylaxis protocols if indicated",
      "Complete incident documentation"
    ],
    preventionMeasures: [
      "Use safety-engineered devices when available",
      "Never recap needles using both hands",
      "Dispose of sharps immediately after use in designated containers",
      "Do not overfill sharps containers",
      "Follow safe injection practices",
      "Maintain awareness and concentration during procedures",
      "Use appropriate lighting and workspace",
      "Avoid rushing during procedures"
    ],
    safeInjectionPractices: [
      "Use a sterile, single-use, disposable needle and syringe for each injection",
      "Never reuse needles or syringes",
      "Use single-dose vials when possible",
      "If multi-dose vials must be used, handle them safely",
      "Maintain aseptic technique throughout the procedure",
      "Dispose of sharps immediately after use"
    ]
  },

  transmissionBasedPrecautions: {
    definition: "Additional infection control measures used for patients with known or suspected infectious diseases, in addition to Standard Precautions",
    types: {
      contact: {
        name: "Contact Precautions",
        indication: "For infections spread by direct or indirect contact with the patient or patient's environment",
        ppe: ["Gown", "Gloves"],
        examples: ["MRSA", "VRE", "C. difficile", "Scabies"],
        patientPlacement: "Single room preferred, or cohort with same organism",
        equipment: "Dedicated or disposable equipment preferred"
      },
      droplet: {
        name: "Droplet Precautions",
        indication: "For infections spread by large respiratory droplets (>5 microns)",
        ppe: ["Surgical mask", "Eye protection if risk of splash"],
        examples: ["Influenza", "Pertussis", "Pneumonic plague", "Streptococcal pharyngitis"],
        patientPlacement: "Single room preferred, or cohort with same organism",
        distance: "Maintain 3 feet distance from patient"
      },
      airborne: {
        name: "Airborne Precautions",
        indication: "For infections spread by small airborne particles (<5 microns)",
        ppe: ["N95 respirator or higher level protection"],
        examples: ["Tuberculosis", "Measles", "Varicella", "SARS"],
        patientPlacement: "Airborne infection isolation room (AIIR) with negative pressure",
        ventilation: "6-12 air changes per hour, air exhausted to outside or HEPA filtered"
      }
    },
    generalInstructions: [
      "Use appropriate PPE for each type of precaution",
      "Follow proper hand hygiene before and after patient contact",
      "Implement environmental cleaning protocols",
      "Use dedicated patient-care equipment when possible",
      "Follow visitor restrictions as applicable",
      "Educate patient and family about precautions",
      "Continue precautions until patient is no longer infectious"
    ]
  },

  fitTest: {
    definition: "A procedure to ensure that a respirator forms an adequate seal to the wearer's face",
    types: [
      {
        name: "Qualitative Fit Test",
        description: "Uses taste, smell, or irritation to detect leakage around the respirator seal",
        methods: ["Saccharin", "Bitrex", "Irritant smoke", "Isoamyl acetate"]
      },
      {
        name: "Quantitative Fit Test",
        description: "Uses instruments to measure the amount of leakage into the respirator",
        equipment: ["PortaCount", "AccuFit 9000"]
      }
    ],
    indications: [
      "Before initial use of any respirator",
      "Annually thereafter",
      "When there are changes in facial features that could affect fit",
      "When switching to a different respirator model or size",
      "When the employee reports problems with respirator fit"
    ],
    requirements: [
      "Medical evaluation must be completed before fit testing",
      "Fit testing must be conducted by qualified personnel",
      "Results must be documented",
      "Employee must be trained on proper use and maintenance"
    ],
    process: [
      "Complete medical assessment form",
      "Select appropriate respirator model and size",
      "Conduct fit test using approved protocol",
      "Document results on fit test form",
      "Train employee on proper donning, doffing, and seal checking",
      "Provide copy of results to employee"
    ]
  },

  papr: {
    definition: "Powered Air Purifying Respirator - a type of respirator that uses a blower to force air through filter cartridges or canisters",
    components: [
      "Blower unit with battery",
      "Breathing tube",
      "Headgear (hood, helmet, or facepiece)",
      "HEPA filters",
      "Battery charger"
    ],
    indications: [
      "When N95 fit testing fails",
      "For extended use periods",
      "For individuals who cannot wear tight-fitting respirators due to facial hair or medical conditions",
      "In high-risk environments requiring higher protection levels",
      "When comfort is important for extended wear"
    ],
    beforeUse: [
      "Check battery charge level",
      "Verify airflow rate meets specifications",
      "Inspect all components for damage",
      "Ensure HEPA filters are properly installed",
      "Check breathing tube connections"
    ],
    airflowCheck: [
      "Turn on blower unit",
      "Check that airflow indicator shows adequate flow",
      "Listen for unusual sounds",
      "Feel for proper airflow at breathing zone"
    ],
    donning: [
      "Put on other PPE first (gown, gloves)",
      "Place headgear over head",
      "Connect breathing tube",
      "Turn on blower unit",
      "Adjust headgear for comfort and seal",
      "Verify adequate airflow"
    ],
    doffing: [
      "Turn off blower unit",
      "Remove headgear carefully to avoid contamination",
      "Disconnect breathing tube",
      "Remove other PPE in proper sequence",
      "Perform hand hygiene"
    ],
    maintenance: [
      "Clean and disinfect after each use",
      "Replace HEPA filters according to schedule",
      "Charge battery after each use",
      "Store in clean, dry location",
      "Inspect regularly for damage"
    ],
    advantages: [
      "Higher protection factor than N95 respirators",
      "More comfortable for extended wear",
      "Suitable for individuals who cannot wear tight-fitting respirators",
      "Provides positive pressure in breathing zone",
      "Reduces breathing resistance"
    ]
  }
};

// Search function to find relevant information
export function searchKnowledge(query) {
  const lowerQuery = query.toLowerCase();
  const results = [];

  // Search through all sections
  Object.entries(knowledgeBase).forEach(([section, data]) => {
    if (lowerQuery.includes(section.toLowerCase()) || 
        JSON.stringify(data).toLowerCase().includes(lowerQuery)) {
      results.push({
        section,
        data,
        relevance: calculateRelevance(lowerQuery, section, data)
      });
    }
  });

  return results.sort((a, b) => b.relevance - a.relevance);
}

function calculateRelevance(query, section, data) {
  let score = 0;
  const queryWords = query.split(' ');
  
  queryWords.forEach(word => {
    if (section.toLowerCase().includes(word)) score += 10;
    if (JSON.stringify(data).toLowerCase().includes(word)) score += 1;
  });
  
  return score;
}

export default knowledgeBase;
