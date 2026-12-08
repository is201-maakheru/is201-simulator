/* Generated from model.py by site_data.py. Do not edit by hand. */
window.WGG_DATA = {
 "indicators": [
  {
   "key": "Accuracy",
   "label": "Grading accuracy",
   "area": "AI and professional responsibility",
   "means": "Whether a grading decision aligns with the student's demonstrated work and the course rubric.",
   "who": "Students, departments, and anyone who relies on grades"
  },
  {
   "key": "Fairness",
   "label": "Fairness to diverse writers",
   "area": "Equity and social justice",
   "means": "Whether a policy creates a greater risk that grading errors or poorer outcomes will fall disproportionately on multilingual and non-standard-English writers. Higher means lower risk. It does not measure fairness for every student group.",
   "who": "Multilingual and non-standard-English writers"
  },
  {
   "key": "Procedural",
   "label": "Procedural fairness",
   "area": "Technology governance",
   "means": "Whether, where AI is used in grading or feedback, students receive notice, understandable reasons, and an accessible opportunity to seek review.",
   "who": "Students"
  },
  {
   "key": "Accountability",
   "label": "Governance accountability",
   "area": "Technology governance and responsible innovation",
   "means": "Whether the institution can identify who is responsible for a grading decision and whether that actor has the authority, evidence, and traceability needed to explain, justify, and correct it.",
   "who": "Instructors and university administration"
  },
  {
   "key": "Privacy",
   "label": "Privacy and data protection",
   "area": "Privacy, data, and digital rights",
   "means": "Whether student work and identity are handled with appropriate minimisation, control, security, and retention safeguards.",
   "who": "Students, the Data Protection Officer, IT staff"
  },
  {
   "key": "Workload",
   "label": "Staff workload and administrative burden",
   "area": "Professional practice",
   "means": "The combined staff time required for grading, review, documentation, appeals, auditing, and privacy administration. Higher means lower burden.",
   "who": "Instructors and teaching assistants"
  },
  {
   "key": "Environment",
   "label": "Environmental sustainability (proportionality of AI use)",
   "area": "Computing and sustainability",
   "means": "Whether the computing used for grading is proportionate to its educational purpose and has a lower environmental footprint.",
   "who": "The environment and local communities"
  }
 ],
 "concepts": {
  "C": "Consequences: how serious and how likely the outcomes are (Pugoy, 2026b, Question 3); the group adds time horizon and reversibility",
  "DR": "Duties and rights: which duties and rights are involved (Pugoy, 2026b, Question 4)",
  "V": "Character and virtue: what responsible professional character requires (Pugoy, 2026b, Question 5)",
  "DJ": "Justice and fairness: how benefits and burdens are distributed (Pugoy, 2026b, Question 6)",
  "PJ": "Procedural fairness: notice, reasons and a chance to contest a decision (NPC, 2024, Sec. 2; applies Pugoy, 2026b, Question 6)",
  "ALT": "Alternatives: which other options are available (Pugoy, 2026b, Question 8), applied here as human review, phased deployment and monitoring",
  "ACM": "ACM Code of Ethics and Professional Conduct, by principle number (Association for Computing Machinery, 2018)",
  "FIP": "OECD fair information practices (Reynolds, 2019, Ch. 4)",
  "DPA": "Data Privacy Act principles: transparency, legitimate purpose, proportionality, with data minimisation (Pugoy, 2026c)",
  "FMEA": "Failure mode and effects analysis: severity and detection (Reynolds, 2019, Ch. 7)",
  "SUS": "Sustainability: whether AI's benefits justify its computing and resource use (Pugoy, 2026d)",
  "AIE": "AI ethics principles: humans remain accountable; meaningful human oversight; transparency and explainability; fairness and non-discrimination; privacy for data sent to AI services (Pugoy, 2026d)",
  "DEP": "Responsible deployment: testing, staged deployment, monitoring and rollback before broad release (Pugoy, 2026e)"
 },
 "decisions": [
  {
   "name": "AI involvement",
   "about": "How much of the grading judgement passes to AI.",
   "applies": "Always",
   "options": [
    {
     "name": "Human only",
     "effects": {
      "Accountability": 10,
      "Privacy": 10,
      "Workload": -15,
      "Environment": 5
     },
     "tag": "Reasoned",
     "why": "Instructors and other authorised graders grade everything: a person answers for every grade and no student work goes to an AI service, but staff carry the full grading load.",
     "because": "No third-party AI processing occurs and an authorised human grader makes every grade, so responsibility and data stay inside the university; but graders get no time relief, and no AI computing is used.",
     "evidence": "Reasoned. The workload direction is the mirror of the time savings reported for AI-assisted grading (Apillanes et al., 2026; Abiad et al., 2025).",
     "weight": "Governance accountability +10 and Privacy +10: clear, routine benefits. Workload −15: a recurring load every term in every course (time-horizon exception, approved by the group). Environment +5: a calibration assumption that grading without AI inference is the most proportionate computing use; it marks avoided inference, not a measured footprint.",
     "concepts": "DR (role duty to grade) · DJ (instructors carry the burden) · ACM 2.5",
     "assumption": "Manual grading's environmental footprint is treated as negligible, which has not been compared with total AI resource use. Human graders can also be biased, inconsistent or fatigued; the model does not score human grading error separately (the rubric decision partly captures it)."
    },
    {
     "name": "AI feedback only, no grade",
     "effects": {
      "Accountability": 5,
      "Privacy": -5,
      "Workload": -5
     },
     "tag": "Reasoned",
     "why": "AI drafts comments while instructors still set every grade: grades stay human, but student work is processed by AI and checking the comments takes time.",
     "because": "The instructor keeps the grading judgement; the AI only drafts feedback, so there is no AI grade to check or appeal.",
     "evidence": "Reasoned. In one chemistry-lab implementation, GTAs self-reported 2–3 fewer weekly hours grading lab reports, with no significant difference for in-lab work (Abiad et al., 2025).",
     "weight": "All ±5: small, easily reversed effects. Workload −5 is not an absolute increase in work: it is still 10 points more relief than human-only grading (−15).",
     "concepts": "V (instructor keeps judgement) · ALT (human decides) · FIP (use limitation) · AIE (human oversight)",
     "assumption": "Checking AI comments takes enough time that relief is smaller than when AI proposes the grade."
    },
    {
     "name": "AI suggests, instructor decides",
     "effects": {
      "Fairness": -5,
      "Privacy": -5,
      "Workload": 10,
      "Environment": -5
     },
     "tag": "Mixed",
     "why": "AI proposes a grade that the instructor accepts or changes: grading gets faster, but AI suggestions can anchor judgement and student work leaves the instructor's hands.",
     "because": "Human-supervised AI grading saved time in some reported workflows (Workload +10). Each submission still goes to an AI service (Privacy −5) and runs an inference (Environment −5), and AI scoring has varied by model and student group (Fairness −5). The instructor's decision is assumed to absorb the accuracy risk, so this option carries no accuracy effect of its own; checking for errors is scored separately under Verification.",
     "evidence": "Mixed. Workload direction sourced: one CS1 course reported 40% less grading time with an LLM-assisted workflow (Apillanes et al., 2026). The accuracy concern (ChatGPT 3.5 matched teachers' final grades on about 30% of 463 exam responses; Flodén, 2025) is why Verification is a separate decision; it is not scored here. Fairness, Privacy and Environment −5 are reasoned calibration.",
     "weight": "Workload +10: clear; the source supports direction, not size. Fairness, Privacy, Environment −5: small.",
     "concepts": "C (benefit vs risk) · DJ · ALT (human review) · ACM 2.5 · AIE (human oversight)",
     "assumption": "The instructor genuinely reviews each suggestion; rubber-stamping is not modelled."
    },
    {
     "name": "AI grades automatically (low-stakes)",
     "effects": {
      "Accuracy": -10,
      "Fairness": -10,
      "Procedural": -5,
      "Accountability": -15,
      "Privacy": -10,
      "Workload": 15,
      "Environment": -10
     },
     "tag": "Mixed",
     "why": "AI sets low-stakes grades with no instructor decision: instructors get the most time back, but no one decides each grade and errors or bias can pass unseen.",
     "because": "No person decides each grade. Unsupervised AI grades have differed from teachers' and varied by model and student group (Accuracy −10, Fairness −10). With no human decision-maker, answerability is weakest (Governance accountability −15) and students lose the human intervention the NPC advisory expects for consequential automated decisions (Procedural −5). The group treats fully automated processing of student work as a greater privacy risk than assisted use, because automated decisions engage additional data-subject safeguards (Privacy −10). AI also processes every submission without a human pass, the highest intensity of use (Environment −10), while giving the most time back (Workload +15).",
     "evidence": "Mixed. Accuracy and fairness directions sourced: Flodén (2025); Wetzler et al. (2025), where ChatGPT scored 186 essays differently from eight instructors despite a shared rubric; Pack et al. (2024); Yamashita (2025); by analogy, AI text detectors penalised non-native English writing (Liang et al., 2023). Environment direction from inference-energy research (Luccioni et al., 2024). Governance accountability −15, Privacy −10, Procedural −5 and Workload +15 are reasoned calibration.",
     "weight": "Governance accountability −15: direct answerability is weaker unless a named reviewer has authority to explain and correct the outcome, and that is hard to restore after grades are issued. Workload +15: recurring relief (time-horizon exception). Others ±10 clear; Procedural −5 small.",
     "concepts": "DR (accountability) · DJ · C · ACM 1.2, 1.4, 3.7 · SUS · AIE (accountability, human oversight)",
     "assumption": "Limited to low-stakes work; harms would be larger for high-stakes grades."
    }
   ]
  },
  {
   "name": "Verification",
   "about": "Who checks AI-influenced grades, and whether anyone looks for patterns across student groups.",
   "applies": "Only when AI suggests or grades",
   "options": [
    {
     "name": "None",
     "effects": {
      "Accuracy": -5,
      "Accountability": -10,
      "Workload": 5
     },
     "tag": "Reasoned",
     "why": "No one checks AI-influenced grades: it saves time, but errors go uncaught and no one answers for them.",
     "because": "Without checks, the system has no way to detect a wrong grade before it reaches the student.",
     "evidence": "Reasoned, using the textbook's FMEA idea that failures you cannot detect carry higher risk (Reynolds, 2019, Ch. 7).",
     "weight": "Governance accountability −10: detection failure. Accuracy −5, Workload +5: small.",
     "concepts": "FMEA (detection) · V (diligence) · ACM 2.5 · AIE (accountability)",
     "assumption": "AI-influenced grades contain at least occasional errors that a check would catch."
    },
    {
     "name": "Random spot-checks",
     "effects": {
      "Accuracy": 5,
      "Accountability": 5,
      "Workload": -5
     },
     "tag": "Reasoned",
     "why": "A sample of grades is checked: some errors are caught at modest cost, though most grades are never reviewed.",
     "because": "Sampling catches some errors without reviewing every grade.",
     "evidence": "Reasoned (FMEA detection; NIST, 2023, recommends monitoring).",
     "weight": "All ±5: small.",
     "concepts": "FMEA · ALT (monitoring) · AIE (human oversight)",
     "assumption": "The sample is random and large enough to catch common errors, and errors found are corrected."
    },
    {
     "name": "Every grade checked",
     "effects": {
      "Accuracy": 10,
      "Accountability": 10,
      "Workload": -10
     },
     "tag": "Reasoned",
     "why": "Every AI-influenced grade is reviewed: the most accurate and accountable option, and the most work.",
     "because": "Full review catches individual errors and keeps a person responsible for each grade.",
     "evidence": "Reasoned (FMEA detection; human review as a safeguard).",
     "weight": "All ±10: clear benefits and a clear time cost.",
     "concepts": "V (diligence) · ALT · ACM 2.5 · AIE (human oversight)",
     "assumption": "Reviewers identify and correct material errors before grades are released; they do not merely record them."
    },
    {
     "name": "Spot-checks + bias audit with corrective review",
     "effects": {
      "Accuracy": 5,
      "Fairness": 10,
      "Accountability": 10,
      "Workload": -10
     },
     "tag": "Reasoned",
     "why": "Spot-checks plus an end-of-term comparison of AI and human grades across student groups, coupled with corrective review: systematic bias can be found and acted on, at a real time cost.",
     "because": "Individual spot-checks can identify grading errors, while an end-of-term audit can reveal patterns that do not appear in single cases. When disparities are identified, a corrective-review process investigates the cause, documents findings, reviews whether affected students require remediation, and changes subsequent grading practice where necessary.",
     "evidence": "Reasoned. GPT-4o showed race/ethnicity-related score differences in one English-language-learner essay corpus (Yamashita, 2025), which supports evaluating fairness rather than assuming it; it is not evidence of universal AI bias. NIST (2023) recommends monitoring deployed AI systems, evaluating fairness and bias, and responding when risks are identified; it does not supply the numerical values.",
     "weight": "Fairness +10 and Governance accountability +10: clear. Accuracy +5. Workload −10.",
     "concepts": "DJ · ALT (monitoring) · ACM 1.4 · AIE (fairness)",
     "assumption": "The fairness and governance-accountability benefits are conditional: they represent a policy that requires documented corrective action, such as regrading, model adjustment, or suspending the workflow, not monitoring that merely detects and records problems. Monitoring without that response would justify smaller benefits. An end-of-term audit cannot always remedy grades already issued, which is why the review must decide, for each affected student, whether remediation (such as regrading) is required. The audit also needs group-level data, and the privacy cost of collecting it is not modelled."
    }
   ]
  },
  {
   "name": "Transparency",
   "about": "What students are told about AI's role in their grade.",
   "applies": "Only when AI is used",
   "options": [
    {
     "name": "No disclosure",
     "effects": {
      "Procedural": -10,
      "Accountability": -5,
      "Workload": 5
     },
     "tag": "Reasoned",
     "why": "Students are not told AI was involved: it saves explanation time, but students cannot know to question an AI-shaped grade.",
     "because": "Students may still contest a grade, but they cannot understand or challenge AI's role when its use is undisclosed; responsibility for the AI's part is also harder to examine.",
     "evidence": "Reasoned from law: NPC Advisory 2024-04, Sec. 2(A), on telling data subjects what personal data AI processes, why, and what dispute mechanisms exist; the Data Privacy Act's transparency principle. The size is calibration, not a legal consequence.",
     "weight": "Procedural −10: clear. Governance accountability −5, Workload +5: small.",
     "concepts": "DR (honesty) · PJ · FIP (openness) · DPA (transparency) · ACM 1.3 · AIE (transparency)",
     "assumption": "Students would question or seek review of a grade differently if they knew AI was involved."
    },
    {
     "name": "Disclose AI use",
     "effects": {
      "Procedural": 5,
      "Workload": -5
     },
     "tag": "Reasoned",
     "why": "Students are told AI was involved, but not how: they can ask questions, and instructors spend some time answering them.",
     "because": "Notice is the first step of procedural fairness.",
     "evidence": "Reasoned (NPC Advisory 2024-04, Sec. 2(A); DPA transparency).",
     "weight": "All ±5: small.",
     "concepts": "PJ · DPA (transparency) · AIE (transparency)",
     "assumption": "A notice alone does not tell students how the grade was formed."
    },
    {
     "name": "Full explanation",
     "effects": {
      "Procedural": 15,
      "Accountability": 5,
      "Workload": -10
     },
     "tag": "Reasoned",
     "why": "Students see AI's role, the rubric basis and the reasons for their grade: strong procedural fairness, but explanations take time.",
     "because": "Reasons let students understand and, if needed, challenge a grade.",
     "evidence": "Reasoned from law (NPC Advisory 2024-04, Sec. 2(A), on explaining inputs, risks, expected outputs and dispute mechanisms in clear language). The size is calibration, not a legal consequence.",
     "weight": "Procedural +15: exception linked to privacy and AI-governance duties of explanation (see the note on the NPC advisory's scope in Section 3). Governance accountability +5. Workload −10.",
     "concepts": "PJ · DR · FIP (openness) · ACM 1.3 · AIE (transparency)",
     "assumption": "Explanations are accurate and understandable to students."
    }
   ]
  },
  {
   "name": "Appeal",
   "about": "Whether and how a student can contest an AI-influenced grade.",
   "applies": "Only when AI suggests or grades",
   "options": [
    {
     "name": "No appeal of AI grades",
     "effects": {
      "Procedural": -15,
      "Fairness": -5,
      "Workload": 5
     },
     "tag": "Reasoned",
     "why": "Students cannot contest an AI-influenced grade: it saves time, but mistakes stand.",
     "because": "Students have no defined, accessible route to request correction of an AI-influenced grade (Procedural −15). Where error risks fall unevenly, the lack of a route leaves those errors standing for the students most exposed to them (Fairness −5).",
     "evidence": "Reasoned from law: NPC Advisory 2024-04, Sec. 2(B)(2)(a), on contesting automated decisions that pose a significant risk; Sec. 3(A) on effective mechanisms for data subjects' rights.",
     "weight": "Procedural −15: exception linked to contestability duties (see the note on the NPC advisory's scope in Section 3). Fairness −5, Workload +5.",
     "concepts": "PJ · DR · FIP (individual participation) · AIE (transparency: questioning decisions)",
     "assumption": "Some AI-influenced grades will be wrong, so the lack of a route leaves real errors uncorrected."
    },
    {
     "name": "Limited appeal",
     "effects": {
      "Procedural": 5,
      "Workload": -5
     },
     "tag": "Reasoned",
     "why": "One written request is allowed: a narrow remedy that takes little staff time.",
     "because": "A single route gives students a remedy without full review of every case.",
     "evidence": "Reasoned (NPC Advisory 2024-04, Sec. 2(B)(2)(a)).",
     "weight": "All ±5: small.",
     "concepts": "PJ",
     "assumption": "Students know the route exists and can use it."
    },
    {
     "name": "Open appeal, human review",
     "effects": {
      "Procedural": 15,
      "Fairness": 5,
      "Workload": -10
     },
     "tag": "Reasoned",
     "why": "Any student can have a person review the grade: the strongest remedy, and the most work.",
     "because": "Human review of contested grades corrects errors and restores trust (Procedural +15). Where error risks fall unevenly, an accessible route lets the students most exposed to them seek correction (Fairness +5).",
     "evidence": "Reasoned from law (NPC Advisory 2024-04, Sec. 2(B)(2)(a), on meaningful human intervention; NIST, 2023, recommends appeal and override mechanisms).",
     "weight": "Procedural +15: exception linked to contestability duties (see the note on the NPC advisory's scope in Section 3). Fairness +5: reasoned assumption that, where error risks are unevenly distributed, accessible human appeals may partly reduce group-level unfairness. Workload −10.",
     "concepts": "PJ · DR · ALT (human review) · AIE (transparency: questioning decisions)",
     "assumption": "Reviewers are independent of the original grade."
    }
   ]
  },
  {
   "name": "Rubric",
   "about": "How clearly good work is defined, for AI and human graders alike.",
   "applies": "Always",
   "options": [
    {
     "name": "General criteria",
     "effects": {
      "Accuracy": -5,
      "Fairness": -5,
      "Workload": 5
     },
     "tag": "Reasoned",
     "why": "Grading uses broad criteria: little preparation, but less for any grader to anchor on.",
     "because": "Vague criteria give graders, human or AI, more room to reward style over substance.",
     "evidence": "Reasoned inference. Wetzler et al. (2025) found AI and instructors diverged even with a shared detailed rubric; the group infers that vaguer criteria leave graders even less to anchor on. The study did not test vague criteria directly.",
     "weight": "All ±5: small.",
     "concepts": "V (competence) · DJ",
     "assumption": "General criteria take less preparation time than writing a rubric."
    },
    {
     "name": "Standardized rubric",
     "effects": {
      "Accuracy": 5,
      "Fairness": -5
     },
     "tag": "Reasoned",
     "why": "One rubric across courses: more consistent, but it may fit some courses and writing styles poorly.",
     "because": "A shared rubric improves consistency (Accuracy +5) but cannot reflect every course's aims or writing conventions, so writers whose strengths it does not describe may be marked down (Fairness −5). Treating this as no fairer than general criteria is a calibration choice the group approved.",
     "evidence": "Reasoned.",
     "weight": "All ±5: small.",
     "concepts": "DJ · C",
     "assumption": "One rubric disadvantages some writing styles (Fairness −5)."
    },
    {
     "name": "Course rubric + marked examples",
     "effects": {
      "Accuracy": 10,
      "Fairness": 5,
      "Workload": -5
     },
     "tag": "Reasoned",
     "why": "Course-specific criteria with marked examples give every grader, human or AI, the same reference points, at a preparation cost.",
     "because": "Specific criteria and examples give every grader the same reference points.",
     "evidence": "Reasoned inference: the group infers that marked examples may improve how graders interpret criteria. This is not a direct finding of Wetzler et al. (2025).",
     "weight": "Accuracy +10: clear. Fairness +5, Workload −5.",
     "concepts": "V (competence) · DJ · ACM 2.1",
     "assumption": "Instructors have time to prepare examples."
    }
   ]
  },
  {
   "name": "Data route",
   "about": "How student work reaches the AI, and how much identity goes with it.",
   "applies": "Only when AI is used",
   "options": [
    {
     "name": "Named work to public AI",
     "effects": {
      "Privacy": -20,
      "Workload": 5
     },
     "tag": "Reasoned",
     "why": "Named student work goes to a public AI tool: quick to set up, but student data are processed outside the university's direct systems, while the university remains accountable for safeguards.",
     "because": "Student data are processed outside the university's direct systems, where it has the least say over retention and reuse, while it remains accountable for safeguards.",
     "evidence": "Reasoned from law: Data Privacy Act of 2012 (RA 10173); NPC Advisory 2024-04, Sec. 2(B), under which the university remains accountable for processing by outside services.",
     "weight": "Privacy −20: privacy duties engaged at their weakest point, and hard to reverse once data are shared (the largest size used). Workload +5.",
     "concepts": "DR (privacy) · FIP (use limitation, security safeguards) · DPA (proportionality) · ACM 1.6, 1.7 · AIE (privacy)",
     "assumption": "The public tool may retain or reuse submitted data."
    },
    {
     "name": "Licensed service, data agreement",
     "effects": {
      "Privacy": 5,
      "Workload": -5
     },
     "tag": "Reasoned",
     "why": "A licensed service bound by a data agreement: the university stays accountable for the data, at an administrative cost.",
     "because": "A contract binds the processor, and the university remains the accountable controller.",
     "evidence": "Reasoned from law (NPC Advisory 2024-04, Sec. 2(B), on controllers remaining accountable for their processors; RA 10173).",
     "weight": "All ±5: small.",
     "concepts": "FIP (accountability) · DPA · AIE (privacy)",
     "assumption": "The agreement has enforceable retention, security, purpose-limitation and audit provisions; a contract alone does not make processing safe."
    },
    {
     "name": "Pseudonymized submissions (secure ID mapping)",
     "effects": {
      "Privacy": 15,
      "Accountability": -5,
      "Workload": -5
     },
     "tag": "Reasoned",
     "why": "Names and student numbers are replaced with codes before AI sees the work, and the university keeps a secure key: stronger privacy protection, but grades take an extra step to trace back for appeals.",
     "because": "Data minimisation limits what can leak or be misused (Privacy +15); re-linking codes to students adds a step to every appeal (Governance accountability −5).",
     "evidence": "Reasoned from law (NPC Advisory 2024-04, Sec. 2(E), on excluding personal data that is not needed; DPA proportionality).",
     "weight": "Privacy +15: exception linked to the data-minimisation principle. Governance accountability −5, Workload −5.",
     "concepts": "FIP (collection limitation) · DPA (proportionality) · DR · AIE (privacy)",
     "assumption": "Pseudonymized data remain personal data and can be re-linked; re-identification risk also remains through writing content, metadata and small cohorts. A secure mapping is needed to trace grades back for appeals; the Governance accountability −5 reflects that extra step."
    }
   ]
  },
  {
   "name": "Rollout",
   "about": "How widely AI grading is used at once.",
   "applies": "Only when AI is used",
   "options": [
    {
     "name": "Every course at once",
     "effects": {
      "Fairness": -5,
      "Workload": 5,
      "Environment": -10
     },
     "tag": "Reasoned",
     "why": "AI grading starts in every course at once: the widest relief, but any bias repeats across every course and computing use is highest.",
     "because": "At full scale, more students and courses are exposed to any error before the university can limit the system's reach (Fairness −5), and every course adds AI inferences (Environment −10), in return for the widest relief (Workload +5).",
     "evidence": "Reasoned (NIST, 2023, recommends monitoring AI systems after deployment; Luccioni et al., 2024, on inference energy).",
     "weight": "Environment −10: clear (scale). Fairness −5, Workload +5.",
     "concepts": "C (scale) · ALT · SUS · DEP",
     "assumption": "Problems found after launch take at least a term to correct across all courses."
    },
    {
     "name": "Large-enrolment courses only",
     "effects": {
      "Environment": -5
     },
     "tag": "Reasoned",
     "why": "AI is used only where grading load is heaviest: a smaller footprint than full rollout.",
     "because": "Limiting AI grading to the largest courses reduces computing demand relative to full rollout (Environment −10 becomes −5).",
     "evidence": "Reasoned.",
     "weight": "Environment −5: small.",
     "concepts": "C · SUS · DEP",
     "assumption": "The largest courses are where grading load is heaviest; this option's workload effect is treated as neutral against the midpoint."
    },
    {
     "name": "One-term pilot",
     "effects": {
      "Fairness": 5,
      "Workload": -5,
      "Environment": 5
     },
     "tag": "Reasoned",
     "why": "A one-term pilot: problems can be found before rollout widens, with less relief in the first term.",
     "because": "Testing before broad deployment lets the university learn before harm spreads.",
     "evidence": "Reasoned (NIST, 2023, recommends monitoring; UNESCO guidance asks institutions to validate GenAI systems before use: Miao & Holmes, 2023).",
     "weight": "All ±5: small. Fairness +5 is a monitoring-and-learning assumption: a pilot reduces exposure but does not by itself make grading fairer.",
     "concepts": "ALT (phased deployment) · V (prudence) · SUS · DEP",
     "assumption": "Pilot findings are acted on."
    }
   ]
  }
 ],
 "interactions": [
  {
   "id": "IR1",
   "pair": "AI involvement × Verification",
   "effects": {
    "Accuracy": -10,
    "Accountability": -10
   },
   "tag": "Reasoned",
   "short": "Automatic grading with no verification",
   "if": "AI grades automatically AND verification is None",
   "why": "AI sets the grade and nobody checks it, so errors reach students with no human step at all.",
   "because": "Under AI suggests, the instructor still reviews each suggestion; under automatic grading, no verification means no person looks at the grade at all, so the missing check matters more.",
   "evidence": "Reasoned (Flodén, 2025: unsupervised ChatGPT grades differed from teachers'; FMEA detection).",
   "weight": "Accuracy −10, Governance accountability −10: clear (undetected failures).",
   "concepts": "FMEA · C · ACM 2.5 · AIE (accountability, human oversight)",
   "assumption": "Verification exists only when AI influences grades (it is switched off for human-only and feedback-only policies), so 'None' can occur with either AI suggests or automatic grading. IR1 fires only for the automatic case, not for every 'None'; the main 'None' penalty covers the suggest case. IR1 represents the compounded risk of delegating a grade and choosing no review."
  },
  {
   "id": "IR2",
   "pair": "AI involvement × Rubric",
   "effects": {
    "Accuracy": -5,
    "Fairness": -10
   },
   "tag": "Reasoned",
   "short": "AI grading against vague criteria",
   "if": "AI suggests or grades AND rubric is General criteria",
   "why": "An AI grading against vague criteria can reward style over substance, which can hit non-standard writers hardest.",
   "because": "Vague criteria plus AI grading compounds style-over-substance errors, and LLM scoring of English-language-learner essays varies by model.",
   "evidence": "Reasoned (Wetzler et al., 2025; Pack et al., 2024). Related evidence by analogy: AI text detectors misclassified most TOEFL essays by non-native English writers as AI-generated, because writing with less varied word choice looks machine-like to them (Liang et al., 2023). Detectors are not graders, but the finding shows how AI judgements of writing can penalise second-language style.",
   "weight": "Accuracy −5, Fairness −10.",
   "concepts": "DJ · C · ACM 1.4",
   "assumption": "Fairness cannot be assumed; LLM scoring is not always unfair to multilingual writers."
  },
  {
   "id": "IR3a",
   "pair": "Transparency × Appeal",
   "effects": {
    "Procedural": 10
   },
   "tag": "Reasoned",
   "short": "Full explanation with open appeal",
   "if": "Transparency is Full explanation AND appeal is Open appeal (only when AI suggests or grades)",
   "why": "Students can see how the grade was made and have it reviewed, so the appeal is meaningful.",
   "because": "Students can contest what they can see.",
   "evidence": "Reasoned (NIST, 2023, recommends transparency and appeal mechanisms).",
   "weight": "Procedural +10: clear.",
   "concepts": "PJ · DR · AIE (transparency)",
   "assumption": "Explanations are specific enough for students to identify what to contest."
  },
  {
   "id": "IR3b",
   "pair": "Transparency × Appeal",
   "effects": {
    "Procedural": -5
   },
   "tag": "Reasoned",
   "short": "An appeal route with no disclosure",
   "if": "Transparency is No disclosure AND an appeal is offered (only when AI suggests or grades)",
   "why": "An appeal exists, but students cannot see that AI shaped the grade, so it is hard to use.",
   "because": "An appeal still exists, but it is weaker when a student cannot see the AI's part in the outcome.",
   "evidence": "Reasoned (NIST, 2023).",
   "weight": "Procedural −5: group calibration.",
   "concepts": "PJ · DR (honesty) · AIE (transparency)",
   "assumption": "Students who are not told AI was used cannot frame an appeal about the AI's contribution."
  },
  {
   "id": "IR4a",
   "pair": "Verification × Rollout",
   "effects": {
    "Fairness": -5
   },
   "tag": "Reasoned",
   "short": "Full rollout without a bias audit",
   "if": "Rollout is Every course at once AND verification is not the bias audit with corrective review (only when AI suggests or grades)",
   "why": "AI grading reaches every course without a group-level bias audit, so systematic bias can spread unnoticed.",
   "because": "Spot-checks or full checks catch individual errors, but only the audit compares outcomes across student groups; at full scale without it, group-level bias can spread before anyone looks for it.",
   "evidence": "Reasoned (NIST, 2023; Miao & Holmes, 2023; AERA, APA, & NCME, 2014).",
   "weight": "Fairness −5: group calibration.",
   "concepts": "DJ · ALT · C (scale) · AIE (fairness) · DEP",
   "assumption": "Individual checks do not detect group-level patterns; only the audit compares groups."
  },
  {
   "id": "IR4b",
   "pair": "Verification × Rollout",
   "effects": {
    "Fairness": 5,
    "Accountability": 5
   },
   "tag": "Reasoned",
   "short": "Pilot with a bias audit",
   "if": "Rollout is One-term pilot AND verification is the bias audit with corrective review (only when AI suggests or grades)",
   "why": "A pilot with a bias audit can catch problems before AI grading widens.",
   "because": "Testing and monitoring before broad deployment can catch bias before rollout widens.",
   "evidence": "Reasoned (NIST, 2023; Miao & Holmes, 2023).",
   "weight": "Fairness +5, Governance accountability +5: group calibration.",
   "concepts": "ALT · V (prudence) · DJ · AIE (fairness) · DEP",
   "assumption": "Audit findings are acted on before rollout."
  },
  {
   "id": "IR5",
   "pair": "AI involvement × Rollout",
   "effects": {
    "Environment": -5
   },
   "tag": "Reasoned",
   "short": "Automatic grading in every course",
   "if": "AI grades automatically AND rollout is Every course at once",
   "why": "Every grade in every course runs through AI, multiplying computing use.",
   "because": "Automatic grading and full rollout each carry their own environment cost. IR5 adds only the extra cost of both at once: every grade in every course runs through AI with no human pass, the highest intensity at the widest scale.",
   "evidence": "Reasoned (Luccioni et al., 2024).",
   "weight": "Environment −5: group calibration, not a measured estimate.",
   "concepts": "SUS · C (scale)",
   "assumption": "Per-grade inference cost is roughly constant, so total computing grows with both intensity and scale."
  },
  {
   "id": "IR6",
   "pair": "AI involvement × Appeal",
   "effects": {
    "Accountability": 5
   },
   "tag": "Reasoned",
   "short": "Open appeal under automatic grading",
   "if": "AI grades automatically AND appeal is Open appeal, human review",
   "why": "When AI sets the grade, an open appeal is the only point where a named person reviews it, so contested grades regain someone who can explain and correct them.",
   "because": "Under automatic grading no person decides each grade, so a student's appeal is the only route to a human decision. An open appeal with human review gives contested grades a named reviewer with the authority to explain and correct them, the condition the automatic-grading card names for restoring answerability. Under AI suggests, the instructor already answers for each grade, so the appeal adds less to governance accountability and IR6 does not fire.",
   "evidence": "Reasoned (NPC Advisory 2024-04, Sec. 2(B)(2)(a), on meaningful human intervention and contesting automated decisions; Kaminski & Urban, 2021, who argue for an individual right to contest AI decisions; Lyons et al., 2021, on contesting algorithmic decisions).",
   "weight": "Governance accountability +5: small, because it restores answerability only for the grades students contest; uncontested automatic grades still have no named decision-maker.",
   "concepts": "DR (accountability) · PJ · ALT (human review) · AIE (accountability, human oversight)",
   "assumption": "Reviewers are independent of the AI's output and can change the grade, and students know the route exists. The open appeal's own effects (Procedural +15, Fairness +5) cover what students gain; IR6 covers only the university's ability to answer for contested grades."
  },
  {
   "id": "IR7",
   "pair": "Transparency × Data route",
   "effects": {
    "Privacy": -5
   },
   "tag": "Reasoned",
   "short": "Undisclosed sharing with a public AI tool",
   "if": "Transparency is No disclosure AND data route is Named work to public AI",
   "why": "Named student work goes to a public AI tool and students are not told, so they cannot object to the sharing or ask what happens to their work.",
   "because": "Students can use their data-subject rights, such as the rights to be informed, to object, to access and to erasure, only over processing they know about. Undisclosed sharing removes that control where the university has the least say over retention and reuse. Under a licensed service or pseudonymized submissions the university keeps more control, so non-disclosure matters less for privacy there.",
   "evidence": "Reasoned from law (Data Privacy Act of 2012, RA 10173, Sec. 16, on the rights of data subjects; NPC Advisory 2024-04, Sec. 2(A), on transparency about AI processing). Supporting research: students' acceptance of learning analytics systems is linked to how those systems respect privacy principles (Ifenthaler & Schumacher, 2016), and students' privacy self-management depends on knowing how their data are used (Prinsloo & Slade, 2015).",
   "weight": "Privacy −5: small. The public route's main privacy harm is already scored (−20); IR7 adds only the students' lost chance to act on their own data.",
   "concepts": "DR (privacy, honesty) · FIP (openness, individual participation) · DPA (transparency) · ACM 1.6 · AIE (privacy, transparency)",
   "assumption": "Students who were told about the sharing could act on it, for example by asking questions, objecting or requesting erasure; the size does not depend on how many would."
  }
 ],
 "presets": {
  "High-automation configuration": {
   "AI involvement": "AI grades automatically (low-stakes)",
   "Verification": "None",
   "Transparency": "No disclosure",
   "Appeal": "No appeal of AI grades",
   "Rubric": "General criteria",
   "Data route": "Named work to public AI",
   "Rollout": "Every course at once"
  },
  "Assisted-review configuration": {
   "AI involvement": "AI suggests, instructor decides",
   "Verification": "Spot-checks + bias audit with corrective review",
   "Transparency": "Disclose AI use",
   "Appeal": "Limited appeal",
   "Rubric": "Standardized rubric",
   "Data route": "Licensed service, data agreement",
   "Rollout": "Large-enrolment courses only"
  },
  "Feedback-only pilot configuration": {
   "AI involvement": "AI feedback only, no grade",
   "Verification": "Every grade checked",
   "Transparency": "Full explanation",
   "Appeal": "Open appeal, human review",
   "Rubric": "Course rubric + marked examples",
   "Data route": "Pseudonymized submissions (secure ID mapping)",
   "Rollout": "One-term pilot"
  },
  "Human-grading configuration": {
   "AI involvement": "Human only",
   "Verification": "None",
   "Transparency": "No disclosure",
   "Appeal": "No appeal of AI grades",
   "Rubric": "Course rubric + marked examples",
   "Data route": "Licensed service, data agreement",
   "Rollout": "One-term pilot"
  }
 }
};
