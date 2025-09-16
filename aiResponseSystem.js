import { knowledgeBase, searchKnowledge } from './knowledgeBase.js';

// Enhanced AI Response System for BICSL Chatbot
export class BICSLAISystem {
  constructor() {
    this.knowledgeBase = knowledgeBase;
  }

  generateResponse(userQuery) {
    const lowerQuery = userQuery.toLowerCase();
    
    // Analyze query intent and extract key topics
    const intent = this.analyzeIntent(lowerQuery);
    const topics = this.extractTopics(lowerQuery);
    
    // Generate contextual response based on intent and topics
    return this.buildResponse(intent, topics, userQuery);
  }

  analyzeIntent(query) {
    const intents = {
      definition: ['what is', 'define', 'definition', 'meaning', 'explain'],
      procedure: ['how to', 'steps', 'process', 'procedure', 'technique', 'method'],
      examples: ['example', 'examples', 'instance', 'case'],
      comparison: ['difference', 'compare', 'versus', 'vs', 'between'],
      requirements: ['requirement', 'must', 'should', 'need', 'mandatory'],
      troubleshooting: ['problem', 'issue', 'wrong', 'error', 'fail', 'not working']
    };

    for (const [intent, keywords] of Object.entries(intents)) {
      if (keywords.some(keyword => query.includes(keyword))) {
        return intent;
      }
    }
    return 'general';
  }

  extractTopics(query) {
    const topics = [];
    const topicKeywords = {
      handHygiene: ['hand hygiene', 'hand washing', 'hand rub', '5 moments', 'five moments', 'alcohol', 'soap'],
      ppe: ['ppe', 'personal protective equipment', 'mask', 'gown', 'gloves', 'goggles', 'face shield', 'n95', 'respirator'],
      spillKit: ['spill', 'biological spill', 'spill kit', 'cleanup'],
      needleStickInjury: ['needle stick', 'nsi', 'sharp injury', 'needle', 'sharp'],
      transmissionBasedPrecautions: ['transmission', 'precautions', 'isolation', 'contact', 'droplet', 'airborne'],
      fitTest: ['fit test', 'respirator fit', 'qualitative', 'quantitative'],
      papr: ['papr', 'powered air', 'purifying respirator']
    };

    for (const [topic, keywords] of Object.entries(topicKeywords)) {
      if (keywords.some(keyword => query.includes(keyword))) {
        topics.push(topic);
      }
    }

    return topics.length > 0 ? topics : ['general'];
  }

  buildResponse(intent, topics, originalQuery) {
    if (topics.includes('general') && topics.length === 1) {
      return this.getGeneralResponse();
    }

    let response = '';
    
    topics.forEach((topic, index) => {
      if (index > 0) response += '\n\n---\n\n';
      response += this.getTopicResponse(topic, intent, originalQuery);
    });

    return response || this.getGeneralResponse();
  }

  getTopicResponse(topic, intent, query) {
    const data = this.knowledgeBase[topic];
    if (!data) return '';

    switch (topic) {
      case 'handHygiene':
        return this.getHandHygieneResponse(data, intent, query);
      case 'ppe':
        return this.getPPEResponse(data, intent, query);
      case 'spillKit':
        return this.getSpillKitResponse(data, intent, query);
      case 'needleStickInjury':
        return this.getNeedleStickResponse(data, intent, query);
      case 'transmissionBasedPrecautions':
        return this.getTransmissionPrecautionsResponse(data, intent, query);
      case 'fitTest':
        return this.getFitTestResponse(data, intent, query);
      case 'papr':
        return this.getPAPRResponse(data, intent, query);
      default:
        return '';
    }
  }

  getHandHygieneResponse(data, intent, query) {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('5 moments') || lowerQuery.includes('five moments')) {
      return this.formatFiveMoments(data.fiveMoments);
    }
    
    if (lowerQuery.includes('technique') || lowerQuery.includes('steps') || lowerQuery.includes('how to')) {
      return this.formatHandHygieneTechnique(data.technique);
    }
    
    if (lowerQuery.includes('types') || lowerQuery.includes('difference')) {
      return this.formatHandHygieneTypes(data.types);
    }

    // General hand hygiene response
    return `**Hand Hygiene - The Foundation of Infection Control**

${data.definition}

**Key Types:**
${data.types.map(type => `• **${type.name}** (${type.duration})`).join('\n')}

**The Five Moments of Hand Hygiene:**
${data.fiveMoments.map(moment => `${moment.moment}. ${moment.title}`).join('\n')}

**Important Requirements:**
${data.requirements.map(req => `• ${req}`).join('\n')}

*Would you like detailed information about any specific aspect of hand hygiene?*`;
  }

  formatFiveMoments(moments) {
    return `**The Five Moments of Hand Hygiene**

${moments.map(moment => `
**Moment ${moment.moment}: ${moment.title}**
• **Why:** ${moment.why}
• **When:** ${moment.when}
• **Examples:**
${moment.examples.map(ex => `  - ${ex}`).join('\n')}
`).join('\n')}

*These five moments are critical for preventing healthcare-associated infections and protecting both patients and healthcare workers.*`;
  }

  formatHandHygieneTechnique(technique) {
    return `**Hand Hygiene Techniques**

**Alcohol-Based Hand Rub (20-30 seconds):**
${technique.alcoholBased.map((step, i) => `${i + 1}. ${step}`).join('\n')}

**Hand Washing with Soap and Water (40-60 seconds):**
${technique.soapAndWater.map((step, i) => `${i + 1}. ${step}`).join('\n')}

**Remember:** Alcohol-based hand rub is preferred in most clinical situations, but soap and water is mandatory when hands are visibly soiled or when caring for patients with spore-forming pathogens like C. difficile.`;
  }

  formatHandHygieneTypes(types) {
    return `**Types of Hand Hygiene**

${types.map(type => `
**${type.name}**
• Duration: ${type.duration}
${type.preferred ? '• **Preferred method** in most clinical situations' : ''}
${type.advantages ? `• Advantages:\n${type.advantages.map(adv => `  - ${adv}`).join('\n')}` : ''}
${type.mandatory ? `• Mandatory when:\n${type.mandatory.map(req => `  - ${req}`).join('\n')}` : ''}
`).join('\n')}`;
  }

  getPPEResponse(data, intent, query) {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('n95') || lowerQuery.includes('respirator')) {
      return this.formatN95Info(data.types.n95Respirator);
    }
    
    if (lowerQuery.includes('donning') || lowerQuery.includes('doffing') || lowerQuery.includes('putting on') || lowerQuery.includes('taking off')) {
      return this.formatPPEProcedures();
    }

    return `**Personal Protective Equipment (PPE)**

${data.definition}

**Types of PPE in Healthcare:**

**Gowns:**
${data.types.gowns.indications.map(ind => `• ${ind}`).join('\n')}

**Surgical Masks:**
${data.types.surgicalMask.indications.map(ind => `• ${ind}`).join('\n')}

**N95 Respirators:**
${data.types.n95Respirator.indications.map(ind => `• ${ind}`).join('\n')}

**Eye Protection:**
• **Goggles:** ${data.types.eyeProtection.goggles}
• **Face Shields:** ${data.types.eyeProtection.faceShields}

**Gloves:**
${data.types.gloves.types.map(type => `• ${type}`).join('\n')}

*Ask me about specific PPE donning/doffing procedures or N95 respirator requirements for detailed information.*`;
  }

  formatN95Info(n95Data) {
    return `**N95 Respirator Information**

**Purpose:**
${n95Data.indications.map(ind => `• ${ind}`).join('\n')}

**Requirements:**
${n95Data.requirements.map(req => `• ${req}`).join('\n')}

**User Seal Check:**
${n95Data.sealCheck}

**General Instructions:**
${n95Data.generalInstructions.map(inst => `• ${inst}`).join('\n')}

**Important:** Medical evaluation is required before using N95 respirators, and fit testing must be performed annually or when changing respirator models.`;
  }

  formatPPEProcedures() {
    return `**PPE Donning and Doffing Procedures**

**General Donning Sequence:**
1. Perform hand hygiene
2. Put on gown
3. Put on mask or respirator
4. Put on eye protection (if required)
5. Put on gloves

**General Doffing Sequence:**
1. Remove gloves
2. Perform hand hygiene
3. Remove eye protection (if worn)
4. Remove gown
5. Remove mask or respirator
6. Perform hand hygiene

**Key Points:**
• Always perform hand hygiene before donning and after doffing PPE
• Avoid touching the front of PPE during removal
• Remove PPE in a way that prevents contamination
• Dispose of single-use PPE appropriately
• Clean and disinfect reusable PPE according to guidelines

*For specific step-by-step procedures, refer to your facility's PPE protocols.*`;
  }

  getSpillKitResponse(data, intent, query) {
    return `**Biological Spill Management**

**Common Causes of Biological Spills:**
${data.causes.map(cause => `• ${cause}`).join('\n')}

**Types of Spill Kits:**
${data.types.map(type => `• ${type}`).join('\n')}

**Essential Components:**
${data.components.map(comp => `• ${comp}`).join('\n')}

**Management Process:**
${data.managementProcess.map((step, i) => `${i + 1}. ${step}`).join('\n')}

**Remember:** Always prioritize personal safety and use appropriate PPE when managing biological spills. Follow your facility's specific spill response procedures.`;
  }

  getNeedleStickResponse(data, intent, query) {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('prevention') || lowerQuery.includes('prevent')) {
      return `**Needle Stick Injury Prevention**

**Prevention Measures:**
${data.preventionMeasures.map(measure => `• ${measure}`).join('\n')}

**Safe Injection Practices:**
${data.safeInjectionPractices.map(practice => `• ${practice}`).join('\n')}

**Key Principle:** Never recap needles and always dispose of sharps immediately after use in designated containers.`;
    }

    return `**Needle Stick Injury (NSI) Management**

**Definition:** ${data.definition}

**Common Causes:**
${data.causes.map(cause => `• ${cause}`).join('\n')}

**Immediate Management Steps:**
${data.immediateManagement.map((step, i) => `${i + 1}. ${step}`).join('\n')}

**Prevention is Key:**
${data.preventionMeasures.slice(0, 4).map(measure => `• ${measure}`).join('\n')}

**Critical:** Report all needle stick injuries immediately and seek medical evaluation for potential post-exposure prophylaxis.`;
  }

  getTransmissionPrecautionsResponse(data, intent, query) {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('contact')) {
      return this.formatPrecautionType(data.types.contact);
    }
    if (lowerQuery.includes('droplet')) {
      return this.formatPrecautionType(data.types.droplet);
    }
    if (lowerQuery.includes('airborne')) {
      return this.formatPrecautionType(data.types.airborne);
    }

    return `**Transmission-Based Precautions**

${data.definition}

**Three Types of Transmission-Based Precautions:**

**1. Contact Precautions**
• For: ${data.types.contact.indication}
• PPE: ${data.types.contact.ppe.join(', ')}
• Examples: ${data.types.contact.examples.join(', ')}

**2. Droplet Precautions**
• For: ${data.types.droplet.indication}
• PPE: ${data.types.droplet.ppe.join(', ')}
• Examples: ${data.types.droplet.examples.join(', ')}

**3. Airborne Precautions**
• For: ${data.types.airborne.indication}
• PPE: ${data.types.airborne.ppe.join(', ')}
• Examples: ${data.types.airborne.examples.join(', ')}

**General Instructions:**
${data.generalInstructions.map(inst => `• ${inst}`).join('\n')}`;
  }

  formatPrecautionType(precaution) {
    return `**${precaution.name}**

**Indication:** ${precaution.indication}

**Required PPE:** ${precaution.ppe.join(', ')}

**Common Examples:** ${precaution.examples.join(', ')}

**Patient Placement:** ${precaution.patientPlacement}

${precaution.distance ? `**Distance:** ${precaution.distance}` : ''}
${precaution.ventilation ? `**Ventilation:** ${precaution.ventilation}` : ''}
${precaution.equipment ? `**Equipment:** ${precaution.equipment}` : ''}`;
  }

  getFitTestResponse(data, intent, query) {
    return `**Respirator Fit Testing**

**Definition:** ${data.definition}

**Types of Fit Tests:**
${data.types.map(type => `• **${type.name}:** ${type.description}`).join('\n')}

**When Fit Testing is Required:**
${data.indications.map(ind => `• ${ind}`).join('\n')}

**Requirements:**
${data.requirements.map(req => `• ${req}`).join('\n')}

**Fit Testing Process:**
${data.process.map((step, i) => `${i + 1}. ${step}`).join('\n')}

**Important:** Fit testing must be performed by qualified personnel and documented properly. Annual retesting is required.`;
  }

  getPAPRResponse(data, intent, query) {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('components') || lowerQuery.includes('parts')) {
      return `**PAPR Components**

${data.definition}

**Essential Components:**
${data.components.map(comp => `• ${comp}`).join('\n')}`;
    }
    
    if (lowerQuery.includes('procedure') || lowerQuery.includes('how to') || lowerQuery.includes('steps')) {
      return this.formatPAPRProcedures(data);
    }

    return `**Powered Air Purifying Respirator (PAPR)**

**Definition:** ${data.definition}

**Components:**
${data.components.map(comp => `• ${comp}`).join('\n')}

**Indications for Use:**
${data.indications.map(ind => `• ${ind}`).join('\n')}

**Advantages:**
${data.advantages.map(adv => `• ${adv}`).join('\n')}

**Key Procedures:**
• Pre-use checks (battery, airflow, filters)
• Proper donning and doffing sequences
• Regular maintenance and cleaning
• Filter replacement schedules

*Ask about specific PAPR procedures for detailed step-by-step instructions.*`;
  }

  formatPAPRProcedures(data) {
    return `**PAPR Procedures**

**Before Use Checklist:**
${data.beforeUse.map(check => `• ${check}`).join('\n')}

**Airflow Check:**
${data.airflowCheck.map(step => `• ${step}`).join('\n')}

**Donning Procedure:**
${data.donning.map((step, i) => `${i + 1}. ${step}`).join('\n')}

**Doffing Procedure:**
${data.doffing.map((step, i) => `${i + 1}. ${step}`).join('\n')}

**Maintenance Requirements:**
${data.maintenance.map(req => `• ${req}`).join('\n')}`;
  }

  getGeneralResponse() {
    return `**Welcome to the BICSL AI Assistant!**

I can help you with information about the Basic Infection Control Skills License (BICSL) program. Here are the main topics I can assist with:

**🧼 Hand Hygiene**
- Five moments of hand hygiene
- Proper techniques and duration
- Types of hand hygiene products

**🛡️ Personal Protective Equipment (PPE)**
- Types of PPE and their uses
- Donning and doffing procedures
- N95 respirator requirements

**🧽 Spill Kit Management**
- Biological spill cleanup procedures
- Spill kit components and types

**💉 Needle Stick Injury (NSI)**
- Prevention strategies
- Immediate management steps
- Reporting procedures

**🏥 Transmission-Based Precautions**
- Contact, droplet, and airborne precautions
- Isolation requirements
- PPE selection

**😷 Fit Testing**
- Respirator fit testing procedures
- Qualitative vs quantitative testing

**🔋 PAPR (Powered Air Purifying Respirator)**
- Components and assembly
- Proper use and maintenance

**Ask me specific questions about any of these topics!** For example:
- "What are the 5 moments of hand hygiene?"
- "How do I properly don and doff PPE?"
- "What should I do if I have a needle stick injury?"
- "What's the difference between contact and droplet precautions?"`;
  }
}

export default BICSLAISystem;
