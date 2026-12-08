# Builds site/js/data.js from model.py (weights) plus the rule metadata below.
# Weights are read from model.py so the site can never drift from the tested model.
import json, importlib.util, io, contextlib, os
HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(HERE, 'site') if os.path.isdir(os.path.join(HERE, 'site')) else HERE  # flat repository: scripts sit beside the pages
sp = importlib.util.spec_from_file_location('m', os.path.join(HERE, 'model.py')); m = importlib.util.module_from_spec(sp)
with contextlib.redirect_stdout(io.StringIO()): sp.loader.exec_module(m)

indicators = [
 dict(key="Accuracy", label="Grading accuracy", area="AI and professional responsibility",
      means="Whether a grading decision aligns with the student's demonstrated work and the course rubric.", who="Students, departments, and anyone who relies on grades"),
 dict(key="Fairness", label="Fairness to diverse writers", area="Equity and social justice",
      means="Whether a policy creates a greater risk that grading errors or poorer outcomes will fall disproportionately on multilingual and non-standard-English writers. Higher means lower risk. It does not measure fairness for every student group.", who="Multilingual and non-standard-English writers"),
 dict(key="Procedural", label="Procedural fairness", area="Technology governance",
      means="Whether, where AI is used in grading or feedback, students receive notice, understandable reasons, and an accessible opportunity to seek review.", who="Students"),
 dict(key="Accountability", label="Governance accountability", area="Technology governance and responsible innovation",
      means="Whether the institution can identify who is responsible for a grading decision and whether that actor has the authority, evidence, and traceability needed to explain, justify, and correct it.", who="Instructors and university administration"),
 dict(key="Privacy", label="Privacy and data protection", area="Privacy, data, and digital rights",
      means="Whether student work and identity are handled with appropriate minimisation, control, security, and retention safeguards.", who="Students, the Data Protection Officer, IT staff"),
 dict(key="Workload", label="Staff workload and administrative burden", area="Professional practice",
      means="The combined staff time required for grading, review, documentation, appeals, auditing, and privacy administration. Higher means lower burden.", who="Instructors and teaching assistants"),
 dict(key="Environment", label="Environmental sustainability (proportionality of AI use)", area="Computing and sustainability",
      means="Whether the computing used for grading is proportionate to its educational purpose and has a lower environmental footprint.", who="The environment and local communities"),
]

# Short concept codes used in the rules table (expanded on Page 3)
concepts = {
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
 "DEP": "Responsible deployment: testing, staged deployment, monitoring and rollback before broad release (Pugoy, 2026e)",
}

# option metadata: why (fired-rule sentence: benefit and cost), because, evidence, weight, concepts, assumption
O = {
"Human only": dict(
 why="Instructors grade everything: a named person answers for every grade and no student work goes to an AI service, but instructors carry the full grading load.",
 because="With no AI in the loop, accountability and data control stay with the university, and instructors get no time relief.",
 evidence="Reasoned. The workload direction is the mirror of the time savings reported for AI-assisted grading (Apillanes et al., 2026; Abiad et al., 2025).",
 weight="Governance accountability +10 and Privacy +10: clear, routine benefits. Workload −15: a recurring load every term in every course (time-horizon exception, approved by the group). Environment +5: calibration assumption.",
 concepts="DR (role duty to grade) · DJ (instructors carry the burden) · ACM 2.5",
 assumption="Manual grading's environmental footprint is treated as negligible; this has not been compared with total AI resource use."),
"AI feedback only, no grade": dict(
 why="AI drafts comments while instructors still set every grade: grades stay human, but student work is processed by AI and checking the comments takes time.",
 because="The instructor keeps the grading judgement; the AI only drafts feedback, so there is no AI grade to check or appeal.",
 evidence="Reasoned. In one chemistry-lab implementation, GTAs self-reported 2–3 fewer weekly hours grading lab reports, with no significant difference for in-lab work (Abiad et al., 2025).",
 weight="All ±5: small, easily reversed effects. Workload −5 is still 10 points of relief over human-only grading.",
 concepts="V (instructor keeps judgement) · ALT (human decides) · FIP (use limitation)",
 assumption="Checking AI comments takes enough time that relief is smaller than when AI proposes the grade."),
"AI suggests, instructor decides": dict(
 why="AI proposes a grade that the instructor accepts or changes: grading gets faster, but AI suggestions can anchor judgement and student work leaves the instructor's hands.",
 because="Human-supervised AI grading saved time in some reported workflows, and studies in specific settings found differences between AI and human grades, so the instructor's decision limits the risk rather than removing it.",
 evidence="Workload direction sourced: one CS1 course reported 40% less grading time with an LLM-assisted workflow (Apillanes et al., 2026). Accuracy concern: ChatGPT 3.5 matched teachers' final grades on about 30% of 463 exam responses (Flodén, 2025).",
 weight="Workload +10: clear; the source supports direction, not size. Fairness, Privacy, Environment −5: small.",
 concepts="C (benefit vs risk) · DJ · ALT (human review) · ACM 2.5",
 assumption="The instructor genuinely reviews each suggestion; rubber-stamping is not modelled."),
"AI grades automatically (low-stakes)": dict(
 why="AI sets low-stakes grades with no instructor decision: instructors get the most time back, but no one decides each grade and errors or bias can pass unseen.",
 because="Studies in specific settings found that unsupervised AI grades differed from teachers', and that LLM essay scoring varied by model and by student group.",
 evidence="Sourced. Flodén (2025); Wetzler et al. (2025): ChatGPT scored 186 essays differently from eight instructors despite a shared rubric; Pack et al. (2024); Yamashita (2025); by analogy, AI text detectors penalised non-native English writing (Liang et al., 2023); inference energy (Luccioni et al., 2024).",
 weight="Governance accountability −15: hard to reverse, no one answers. Workload +15: recurring relief (time-horizon exception). Others ±10 clear; Procedural −5 small.",
 concepts="DR (accountability) · DJ · C · ACM 1.2, 1.4, 3.7 · SUS",
 assumption="Limited to low-stakes work; harms would be larger for high-stakes grades."),
"None": dict(
 why="No one checks AI-influenced grades: it saves time, but errors go uncaught and no one answers for them.",
 because="Without checks, the system has no way to detect a wrong grade before it reaches the student.",
 evidence="Reasoned, using the textbook's FMEA idea that failures you cannot detect carry higher risk (Reynolds, 2019, Ch. 7).",
 weight="Governance accountability −10: detection failure. Accuracy −5, Workload +5: small.",
 concepts="FMEA (detection) · V (diligence) · ACM 2.5",
 assumption="None beyond the general model assumptions."),
"Random spot-checks": dict(
 why="A sample of grades is checked: some errors are caught at modest cost, though most grades are never reviewed.",
 because="Sampling catches some errors without reviewing every grade.",
 evidence="Reasoned (FMEA detection; NIST, 2023, on monitoring).",
 weight="All ±5: small.", concepts="FMEA · ALT (monitoring)", assumption="The sample is random and large enough to catch common errors."),
"Every grade checked": dict(
 why="Every AI-influenced grade is reviewed: the most accurate and accountable option, and the most work.",
 because="Full review catches individual errors and keeps a person responsible for each grade.",
 evidence="Reasoned (FMEA detection; human review as a safeguard).",
 weight="All ±10: clear benefits and a clear time cost.", concepts="V (diligence) · ALT · ACM 2.5", assumption="Reviewers are not simply rubber-stamping the AI's grade."),
"Spot-checks + bias audit with corrective review": dict(
 why="Spot-checks plus a term-end comparison of AI and human grades across student groups: systematic bias can be found, at a real time cost.",
 because="Single-grade checks miss patterns; comparing groups can reveal bias that no single review shows.",
 evidence="Reasoned. GPT-4o showed race/ethnicity-related score differences on English-language-learner essays (Yamashita, 2025), which supports auditing rather than assuming fairness; NIST (2023) recommends that bias risks be evaluated and monitored.",
 weight="Fairness +10 and Governance accountability +10: clear. Accuracy +5. Workload −10.",
 concepts="DJ · ALT (monitoring) · ACM 1.4",
 assumption="An audit needs group-level data to compare; the privacy cost of collecting it is not modelled."),
"No disclosure": dict(
 why="Students are not told AI was involved: it saves explanation time, but students cannot know to question an AI-shaped grade.",
 because="People cannot contest a process they do not know about.",
 evidence="Reasoned from law: NPC Advisory 2024-04 expects data subjects to be informed about AI processing of personal data; the Data Privacy Act's transparency principle.",
 weight="Procedural −10: clear. Governance accountability −5, Workload +5: small.",
 concepts="DR (honesty) · PJ · FIP (openness) · DPA (transparency) · ACM 1.3",
 assumption="None beyond the general model assumptions."),
"Disclose AI use": dict(
 why="Students are told AI was involved, but not how: they can ask questions, at some cost in instructor time.",
 because="Notice is the first step of procedural fairness.",
 evidence="Reasoned (NPC Advisory 2024-04; DPA transparency).", weight="All ±5: small.",
 concepts="PJ · DPA (transparency)", assumption="A notice alone does not tell students how the grade was formed."),
"Full explanation": dict(
 why="Students see AI's role, the rubric basis and the reasons for their grade: strong procedural fairness, but explanations take time.",
 because="Reasons let students understand and, if needed, challenge a grade.",
 evidence="Reasoned from law (NPC Advisory 2024-04 on explaining AI processing).",
 weight="Procedural +15: exception linked to privacy and AI-governance duties of explanation (see the note on the NPC advisory's scope in Section 3). Governance accountability +5. Workload −10.",
 concepts="PJ · DR · FIP (openness) · ACM 1.3", assumption="Explanations are accurate and understandable to students."),
"No appeal of AI grades": dict(
 why="Students cannot contest an AI-influenced grade: it saves time, but mistakes stand.",
 because="Without a contest route, errors that disadvantage a student cannot be corrected.",
 evidence="Reasoned from law: NPC Advisory 2024-04 expects a way to contest automated decisions that pose significant risk.",
 weight="Procedural −15: exception linked to contestability duties (see the note on the NPC advisory's scope in Section 3). Fairness −5, Workload +5.",
 concepts="PJ · DR · FIP (individual participation)", assumption="None beyond the general model assumptions."),
"Limited appeal": dict(
 why="One written request is allowed: some contestability at modest cost.",
 because="A single route gives students a remedy without full review of every case.",
 evidence="Reasoned (NPC Advisory 2024-04).", weight="All ±5: small.",
 concepts="PJ", assumption="Students know the route exists and can use it."),
"Open appeal, human review": dict(
 why="Any student can have a person review the grade: the strongest remedy, and the most work.",
 because="Human review of contested grades corrects errors and restores trust.",
 evidence="Reasoned from law (NPC Advisory 2024-04; NIST, 2023, on appeal and override).",
 weight="Procedural +15: exception linked to contestability duties, as for No appeal. Fairness +5. Workload −10.",
 concepts="PJ · DR · ALT (human review)", assumption="Reviewers are independent of the original grade."),
"General criteria": dict(
 why="Grading uses broad criteria: little preparation, but less for any grader to anchor on.",
 because="Vague criteria give graders, human or AI, more room to reward style over substance.",
 evidence="Reasoned. AI and instructors diverged even with a shared detailed rubric (Wetzler et al., 2025), so vaguer criteria give less anchoring.",
 weight="All ±5: small.", concepts="V (competence) · DJ",
 assumption="General criteria take less preparation time than writing a rubric."),
"Standardized rubric": dict(
 why="One rubric across courses: more consistent, but it may fit some courses and writing styles poorly.",
 because="A shared rubric improves consistency but cannot reflect every course's aims.",
 evidence="Reasoned.", weight="All ±5: small.", concepts="DJ · C",
 assumption="One rubric disadvantages some writing styles (Fairness −5)."),
"Course rubric + marked examples": dict(
 why="Course-specific criteria with marked examples anchor both human and AI grading, at a preparation cost.",
 because="Specific criteria and examples give every grader the same reference points.",
 evidence="Reasoned (Wetzler et al., 2025, on the limits of rubrics alone).",
 weight="Accuracy +10: clear. Fairness +5, Workload −5.", concepts="V (competence) · DJ · ACM 2.1",
 assumption="Instructors have time to prepare examples."),
"Named work to public AI": dict(
 why="Named student work goes to a public AI tool: quick to set up, but student data are processed outside the university's direct systems, while the university remains accountable for safeguards.",
 because="Student data are processed outside the university's direct systems, where it has the least say over retention and reuse, while it remains accountable for safeguards.",
 evidence="Reasoned from law: Data Privacy Act of 2012 (RA 10173); NPC Advisory 2024-04.",
 weight="Privacy −20: privacy duties engaged at their weakest point, and hard to reverse once data are shared (the largest size used). Workload +5.",
 concepts="DR (privacy) · FIP (use limitation, security safeguards) · DPA (proportionality) · ACM 1.6, 1.7",
 assumption="The public tool may retain or reuse submitted data."),
"Licensed service, data agreement": dict(
 why="A licensed service bound by a data agreement: the university stays accountable for the data, at an administrative cost.",
 because="A contract binds the processor, and the university remains the accountable controller.",
 evidence="Reasoned from law (NPC Advisory 2024-04 on processors; RA 10173).",
 weight="All ±5: small.", concepts="FIP (accountability) · DPA", assumption="The agreement is enforced."),
"Pseudonymized submissions (secure ID mapping)": dict(
 why="Names and IDs are removed before AI sees the work: the strongest privacy protection, but grades are harder to trace back for appeals.",
 because="Data minimisation limits what can leak or be misused.",
 evidence="Reasoned from law (NPC Advisory 2024-04 on minimisation; DPA proportionality).",
 weight="Privacy +15: exception linked to the data-minimisation principle. Governance accountability −5, Workload −5.",
 concepts="FIP (collection limitation) · DPA (proportionality) · DR",
 assumption="Removing identity makes grades harder to trace back for appeal. A secure pseudonymous ID could remove this cost."),
"Every course at once": dict(
 why="AI grading starts in every course at once: the widest relief, but any bias repeats across thousands of grades and computing use is highest.",
 because="At full scale, problems spread before anyone sees them, and every course adds AI inferences.",
 evidence="Reasoned (NIST, 2023, on staged deployment and monitoring; Luccioni et al., 2024, on inference energy).",
 weight="Environment −10: clear (scale). Fairness −5, Workload +5.", concepts="C (scale) · ALT · SUS",
 assumption="None beyond the general model assumptions."),
"Large-enrolment courses only": dict(
 why="AI is used only where grading load is heaviest: a smaller footprint than full rollout.",
 because="Limiting scope limits both computing and the reach of any error.",
 evidence="Reasoned.", weight="Environment −5: small.", concepts="C · SUS",
 assumption="Large courses are where relief matters most."),
"One-term pilot": dict(
 why="A one-term pilot: problems can be found before rollout widens, with less relief in the first term.",
 because="Testing before broad deployment lets the university learn before harm spreads.",
 evidence="Reasoned (NIST, 2023; UNESCO guidance asks institutions to validate GenAI systems before use: Miao & Holmes, 2023).",
 weight="All ±5: small.", concepts="ALT (phased deployment) · V (prudence) · SUS",
 assumption="Pilot findings are acted on."),
}

# ---- Red-team revisions (Dec 4): align each claim with its evidence strength ----
NPC="NPC Advisory 2024-04"
def upd(k, **kw): O[k].update(kw)
upd("Human only", because="No third-party AI processing occurs and a named instructor decides every grade, but instructors get no time relief.",
    assumption="Manual grading's environmental footprint is treated as negligible, which has not been compared with total AI resource use. Human graders can also be biased, inconsistent or fatigued; the model does not score human grading error separately (the rubric decision partly captures it).")
upd("AI feedback only, no grade", weight="All ±5: small, easily reversed effects. Workload −5 is not an absolute increase in work: it is still 10 points more relief than human-only grading (−15).")
upd("AI suggests, instructor decides", tag="Mixed",
    evidence="Mixed. Workload direction sourced: one CS1 course reported 40% less grading time with an LLM-assisted workflow (Apillanes et al., 2026). Accuracy concern sourced: ChatGPT 3.5 matched teachers' final grades on about 30% of 463 exam responses (Flodén, 2025). Fairness, Privacy and Environment −5 are reasoned calibration.")
upd("AI grades automatically (low-stakes)", tag="Mixed",
    evidence="Mixed. Accuracy and fairness directions sourced: Flodén (2025); Wetzler et al. (2025), where ChatGPT scored 186 essays differently from eight instructors despite a shared rubric; Pack et al. (2024); Yamashita (2025); by analogy, AI text detectors penalised non-native English writing (Liang et al., 2023). Environment direction from inference-energy research (Luccioni et al., 2024). Governance accountability −15, Privacy −10, Procedural −5 and Workload +15 are reasoned calibration.")
upd("Spot-checks + bias audit with corrective review",
    evidence="Reasoned. GPT-4o showed race/ethnicity-related score differences on English-language-learner essays (Yamashita, 2025), which supports auditing rather than assuming fairness; NIST (2023) recommends that bias risks be evaluated and monitored.",
    assumption="Audit findings lead to correction, such as regrading or a policy change; detecting bias does not by itself remove it. An audit also needs group-level data, and the privacy cost of collecting it is not modelled.")
upd("Random spot-checks", evidence="Reasoned (FMEA detection; NIST, 2023, recommends monitoring).", assumption="The sample is random and large enough to catch common errors, and errors found are corrected.")
upd("Every grade checked", assumption="Reviewers are not simply rubber-stamping the AI's grade, and errors found are corrected.")
upd("No disclosure", evidence=f"Reasoned from law: {NPC}, Sec. 2(A), on telling data subjects what personal data AI processes, why, and what dispute mechanisms exist; the Data Privacy Act's transparency principle. The size is calibration, not a legal consequence.")
upd("Disclose AI use", evidence=f"Reasoned ({NPC}, Sec. 2(A); DPA transparency).")
upd("Full explanation", evidence=f"Reasoned from law ({NPC}, Sec. 2(A), on explaining inputs, risks, expected outputs and dispute mechanisms in clear language). The size is calibration, not a legal consequence.")
upd("No appeal of AI grades", because="Students have no defined, accessible route to request correction of an AI-influenced grade.",
    evidence=f"Reasoned from law: {NPC}, Sec. 2(B)(2)(a), on contesting automated decisions that pose a significant risk; Sec. 3(A) on effective mechanisms for data subjects' rights.")
upd("Limited appeal", evidence=f"Reasoned ({NPC}, Sec. 2(B)(2)(a)).")
upd("Open appeal, human review", evidence=f"Reasoned from law ({NPC}, Sec. 2(B)(2)(a), on meaningful human intervention; NIST, 2023, recommends appeal and override mechanisms).",
    weight="Procedural +15: exception linked to contestability duties (see the note on the NPC advisory's scope in Section 3). Fairness +5: reasoned assumption that, where error risks are unevenly distributed, accessible human appeals may partly reduce group-level unfairness. Workload −10.")
upd("General criteria", evidence="Reasoned inference. Wetzler et al. (2025) found AI and instructors diverged even with a shared detailed rubric; the group infers that vaguer criteria leave graders even less to anchor on. The study did not test vague criteria directly.")
upd("Course rubric + marked examples", evidence="Reasoned inference: the group infers that marked examples may improve how graders interpret criteria. This is not a direct finding of Wetzler et al. (2025).")
upd("Named work to public AI", evidence=f"Reasoned from law: Data Privacy Act of 2012 (RA 10173); {NPC}, Sec. 2(B), under which the university remains accountable for processing by outside services.")
upd("Licensed service, data agreement", evidence=f"Reasoned from law ({NPC}, Sec. 2(B), on controllers remaining accountable for their processors; RA 10173).",
    assumption="The agreement has enforceable retention, security, purpose-limitation and audit provisions; a contract alone does not make processing safe.")
upd("Pseudonymized submissions (secure ID mapping)",
    why="Names and IDs are removed or replaced before AI sees the work: stronger privacy protection, but grades take an extra step to trace back for appeals.",
    because="Data minimisation limits what can leak or be misused.",
    evidence=f"Reasoned from law ({NPC}, Sec. 2(E), on excluding personal data that is not needed; DPA proportionality).",
    assumption="Re-identification risk remains (writing content, metadata, small cohorts), and a secure mapping is needed to trace grades back for appeals; the Governance accountability −5 reflects that extra step.")
upd("Every course at once", evidence="Reasoned (NIST, 2023, recommends monitoring AI systems after deployment; Luccioni et al., 2024, on inference energy).")
upd("One-term pilot", evidence="Reasoned (NIST, 2023, recommends monitoring; UNESCO guidance asks institutions to validate GenAI systems before use: Miao & Holmes, 2023).",
    weight="All ±5: small. Fairness +5 is a monitoring-and-learning assumption: a pilot reduces exposure but does not by itself make grading fairer.")

upd("Spot-checks + bias audit with corrective review",
    why="Spot-checks plus an end-of-term comparison of AI and human grades across student groups, coupled with corrective review: systematic bias can be found and acted on, at a real time cost.",
    because="Individual spot-checks can identify grading errors, while an end-of-term audit can reveal patterns that do not appear in single cases. When disparities are identified, a corrective-review process investigates the cause, documents findings, reviews whether affected students require remediation, and changes subsequent grading practice where necessary.",
    evidence="Reasoned. GPT-4o showed race/ethnicity-related score differences in one English-language-learner essay corpus (Yamashita, 2025), which supports evaluating fairness rather than assuming it; it is not evidence of universal AI bias. NIST (2023) recommends monitoring deployed AI systems, evaluating fairness and bias, and responding when risks are identified; it does not supply the numerical values.",
    assumption="The fairness and governance-accountability benefits are conditional: they represent a policy that requires documented corrective action, such as regrading, model adjustment, or suspending the workflow, not monitoring that merely detects and records problems. Monitoring without that response would justify smaller benefits. An end-of-term audit cannot always remedy grades already issued, which is why the review must decide, for each affected student, whether remediation (such as regrading) is required. The audit also needs group-level data, and the privacy cost of collecting it is not modelled.")
upd("Every grade checked", assumption="Reviewers identify and correct material errors before grades are released; they do not merely record them.")
upd("AI grades automatically (low-stakes)", weight="Governance accountability −15: direct answerability is weaker unless a named reviewer has authority to explain and correct the outcome, and that is hard to restore after grades are issued. Workload +15: recurring relief (time-horizon exception). Others ±10 clear; Procedural −5 small.")

X = {
"IR1": dict(short="Automatic grading with no verification",
  if_="AI grades automatically AND verification is None",
  why="AI sets the grade and nobody checks it, so errors reach students with no human step at all.",
  because="Under AI suggests, the instructor still reviews each suggestion; under automatic grading, no verification means no person looks at the grade at all, so the missing check matters more.",
  evidence="Reasoned (Flodén, 2025: unsupervised ChatGPT grades differed from teachers'; FMEA detection).",
  weight="Accuracy −10, Governance accountability −10: clear (undetected failures).", concepts="FMEA · C · ACM 2.5",
  assumption="Verification exists only when AI influences grades (it is switched off for human-only and feedback-only policies), so 'None' can occur with either AI suggests or automatic grading. IR1 fires only for the automatic case, not for every 'None'; the main 'None' penalty covers the suggest case. IR1 represents the compounded risk of delegating a grade and choosing no review."),
"IR2": dict(short="AI grading against vague criteria",
  if_="AI suggests or grades AND rubric is General criteria",
  why="An AI grading against vague criteria can reward style over substance, which hits non-standard writers hardest.",
  because="Vague criteria plus AI grading compounds style-over-substance errors, and LLM scoring of English-language-learner essays varies by model.",
  evidence="Reasoned (Wetzler et al., 2025; Pack et al., 2024). Related evidence by analogy: AI text detectors misclassified most TOEFL essays by non-native English writers as AI-generated, because writing with less varied word choice looks machine-like to them (Liang et al., 2023). Detectors are not graders, but the finding shows how AI judgements of writing can penalise second-language style.", weight="Accuracy −5, Fairness −10.", concepts="DJ · C · ACM 1.4",
  assumption="Fairness cannot be assumed; LLM scoring is not always unfair to multilingual writers."),
"IR3a": dict(short="Full explanation with open appeal",
  if_="Transparency is Full explanation AND appeal is Open appeal (only when AI suggests or grades)",
  why="Students can see how the grade was made and have it reviewed, so the appeal is meaningful.",
  because="Students can contest what they can see.", evidence="Reasoned (NIST, 2023, recommends transparency and appeal mechanisms).",
  weight="Procedural +10: clear.", concepts="PJ · DR", assumption="None beyond the general model assumptions."),
"IR3b": dict(short="An appeal route with no disclosure",
  if_="Transparency is No disclosure AND an appeal is offered (only when AI suggests or grades)",
  why="An appeal exists, but students cannot see that AI shaped the grade, so it is hard to use.",
  because="A challenge is less meaningful when a student cannot understand the basis of the AI-influenced outcome.",
  evidence="Reasoned (NIST, 2023).", weight="Procedural −5: group calibration.", concepts="PJ · DR (honesty)",
  assumption="None beyond the general model assumptions."),
"IR4a": dict(short="Full rollout without a bias audit",
  if_="Rollout is Every course at once AND verification is not the bias audit with corrective review (only when AI suggests or grades)",
  why="AI grading reaches every course before anyone checks for bias.",
  because="At full scale without an audit, bias can spread before anyone checks for it.",
  evidence="Reasoned (NIST, 2023; Miao & Holmes, 2023; AERA, APA, & NCME, 2014).", weight="Fairness −5: group calibration.",
  concepts="DJ · ALT · C (scale)", assumption="None beyond the general model assumptions."),
"IR4b": dict(short="Pilot with a bias audit",
  if_="Rollout is One-term pilot AND verification is the bias audit with corrective review (only when AI suggests or grades)",
  why="A pilot with a bias audit can catch problems before AI grading widens.",
  because="Testing and monitoring before broad deployment can catch bias before rollout widens.",
  evidence="Reasoned (NIST, 2023; Miao & Holmes, 2023).", weight="Fairness +5, Governance accountability +5: group calibration.",
  concepts="ALT · V (prudence) · DJ", assumption="Audit findings are acted on before rollout."),
"IR5": dict(short="Automatic grading in every course",
  if_="AI grades automatically AND rollout is Every course at once",
  why="Every grade in every course runs through AI, multiplying computing use.",
  because="Automatic grading sets the intensity of AI use and rollout sets its scale; together, every grade in every course runs through AI inference, which has an energy cost.",
  evidence="Reasoned (Luccioni et al., 2024).", weight="Environment −5: group calibration, not a measured estimate.",
  concepts="SUS · C (scale)", assumption="None beyond the general model assumptions."),
# v1.27 (draft for group review): IR6 and IR7
"IR6": dict(short="Open appeal under automatic grading",
  if_="AI grades automatically AND appeal is Open appeal, human review",
  why="When AI sets the grade, an open appeal is the only point where a named person reviews it, so contested grades regain someone who can explain and correct them.",
  because="Under automatic grading no person decides each grade, so a student's appeal is the only route to a human decision. An open appeal with human review gives contested grades a named reviewer with the authority to explain and correct them, the condition the automatic-grading card names for restoring answerability. Under AI suggests, the instructor already answers for each grade, so the appeal adds less to governance accountability and IR6 does not fire.",
  evidence="Reasoned (NPC Advisory 2024-04, Sec. 2(B)(2)(a), on meaningful human intervention and contesting automated decisions; Kaminski & Urban, 2021, who argue for an individual right to contest AI decisions; Lyons et al., 2021, on contesting algorithmic decisions).",
  weight="Governance accountability +5: small, because it restores answerability only for the grades students contest; uncontested automatic grades still have no named decision-maker.",
  concepts="DR (accountability) · PJ · ALT (human review) · AIE (accountability, human oversight)",
  assumption="Reviewers are independent of the AI's output and can change the grade, and students know the route exists. The open appeal's own effects (Procedural +15, Fairness +5) cover what students gain; IR6 covers only the university's ability to answer for contested grades."),
"IR7": dict(short="Undisclosed sharing with a public AI tool",
  if_="Transparency is No disclosure AND data route is Named work to public AI",
  why="Named student work goes to a public AI tool and students are not told, so they cannot object to the sharing or ask what happens to their work.",
  because="Students can use their data-subject rights, such as the rights to be informed, to object, to access and to erasure, only over processing they know about. Undisclosed sharing removes that control where the university has the least say over retention and reuse. Under a licensed service or pseudonymized submissions the university keeps more control, so non-disclosure matters less for privacy there.",
  evidence="Reasoned from law (Data Privacy Act of 2012, RA 10173, Sec. 16, on the rights of data subjects; NPC Advisory 2024-04, Sec. 2(A), on transparency about AI processing). Supporting research: students' acceptance of learning analytics systems is linked to how those systems respect privacy principles (Ifenthaler & Schumacher, 2016), and students' privacy self-management depends on knowing how their data are used (Prinsloo & Slade, 2015).",
  weight="Privacy −5: small. The public route's main privacy harm is already scored (−20); IR7 adds only the students' lost chance to act on their own data.",
  concepts="DR (privacy, honesty) · FIP (openness, individual participation) · DPA (transparency) · ACM 1.6 · AIE (privacy, transparency)",
  assumption="Students who were told about the sharing could act on it, for example by asking questions, objecting or requesting erasure; the size does not depend on how many would."),
}

decision_meta = {
 "AI involvement": "How much of the grading judgement passes to AI.",
 "Verification": "Who checks AI-influenced grades, and whether anyone looks for patterns across student groups.",
 "Transparency": "What students are told about AI's role in their grade.",
 "Appeal": "Whether and how a student can contest an AI-influenced grade.",
 "Rubric": "How clearly good work is defined, for AI and human graders alike.",
 "Data route": "How student work reaches the AI, and how much identity goes with it.",
 "Rollout": "How widely AI grading is used at once.",
}
# ---- v1.12 revisions: every effect explained, real assumptions, wording fixes (no weight changes) ----
upd("Human only", because="No third-party AI processing occurs and an authorised human grader makes every grade, so responsibility and data stay inside the university; but graders get no time relief, and no AI computing is used.",
    weight="Governance accountability +10 and Privacy +10: clear, routine benefits. Workload −15: a recurring load every term in every course (time-horizon exception, approved by the group). Environment +5: a calibration assumption that grading without AI inference is the most proportionate computing use; it marks avoided inference, not a measured footprint.")
upd("AI suggests, instructor decides",
    because="Human-supervised AI grading saved time in some reported workflows (Workload +10). Each submission still goes to an AI service (Privacy −5) and runs an inference (Environment −5), and AI scoring has varied by model and student group (Fairness −5). The instructor's decision is assumed to absorb the accuracy risk, so this option carries no accuracy effect of its own; checking for errors is scored separately under Verification.",
    evidence="Mixed. Workload direction sourced: one CS1 course reported 40% less grading time with an LLM-assisted workflow (Apillanes et al., 2026). The accuracy concern (ChatGPT 3.5 matched teachers' final grades on about 30% of 463 exam responses; Flodén, 2025) is why Verification is a separate decision; it is not scored here. Fairness, Privacy and Environment −5 are reasoned calibration.")
upd("AI grades automatically (low-stakes)",
    because="No person decides each grade. Unsupervised AI grades have differed from teachers' and varied by model and student group (Accuracy −10, Fairness −10). With no human decision-maker, answerability is weakest (Governance accountability −15) and students lose the human intervention the NPC advisory expects for consequential automated decisions (Procedural −5). The group treats fully automated processing of student work as a greater privacy risk than assisted use, because automated decisions engage additional data-subject safeguards (Privacy −10). AI also processes every submission without a human pass, the highest intensity of use (Environment −10), while giving the most time back (Workload +15).")
upd("No disclosure", because="Students may still contest a grade, but they cannot understand or challenge AI's role when its use is undisclosed; responsibility for the AI's part is also harder to examine.",
    assumption="Students would question or seek review of a grade differently if they knew AI was involved.")
upd("No appeal of AI grades", because="Students have no defined, accessible route to request correction of an AI-influenced grade (Procedural −15). Where error risks fall unevenly, the lack of a route leaves those errors standing for the students most exposed to them (Fairness −5).",
    assumption="Some AI-influenced grades will be wrong, so the lack of a route leaves real errors uncorrected.")
upd("Open appeal, human review", because="Human review of contested grades corrects errors and restores trust (Procedural +15). Where error risks fall unevenly, an accessible route lets the students most exposed to them seek correction (Fairness +5).")
upd("None", assumption="AI-influenced grades contain at least occasional errors that a check would catch.")
upd("Every course at once", because="At full scale, more students and courses are exposed to any error before the university can limit the system's reach (Fairness −5), and every course adds AI inferences (Environment −10), in return for the widest relief (Workload +5).",
    assumption="Problems found after launch take at least a term to correct across all courses.")
upd("Large-enrolment courses only", because="Limiting AI grading to the largest courses reduces computing demand relative to full rollout (Environment −10 becomes −5).",
    assumption="The largest courses are where grading load is heaviest; this option's workload effect is treated as neutral against the midpoint.")
upd("Pseudonymized submissions (secure ID mapping)",
    why="Names and student numbers are replaced with codes before AI sees the work, and the university keeps a secure key: stronger privacy protection, but grades take an extra step to trace back for appeals.",
    because="Data minimisation limits what can leak or be misused (Privacy +15); re-linking codes to students adds a step to every appeal (Governance accountability −5).",
    assumption="Pseudonymized data remain personal data and can be re-linked; re-identification risk also remains through writing content, metadata and small cohorts. A secure mapping is needed to trace grades back for appeals; the Governance accountability −5 reflects that extra step.")
X["IR3a"]["assumption"]="Explanations are specific enough for students to identify what to contest."
X["IR3b"]["assumption"]="Students who are not told AI was used cannot frame an appeal about the AI's contribution."
X["IR3b"]["because"]="An appeal still exists, but it is weaker when a student cannot see the AI's part in the outcome."
X["IR4a"]["because"]="Spot-checks or full checks catch individual errors, but only the audit compares outcomes across student groups; at full scale without it, group-level bias can spread before anyone looks for it."
X["IR4a"]["why"]="AI grading reaches every course without a group-level bias audit, so systematic bias can spread unnoticed."
X["IR4a"]["assumption"]="Individual checks do not detect group-level patterns; only the audit compares groups."
X["IR5"]["because"]="Automatic grading and full rollout each carry their own environment cost. IR5 adds only the extra cost of both at once: every grade in every course runs through AI with no human pass, the highest intensity at the widest scale."
X["IR5"]["assumption"]="Per-grade inference cost is roughly constant, so total computing grows with both intensity and scale."
X["IR2"]["why"]="An AI grading against vague criteria can reward style over substance, which can hit non-standard writers hardest."

upd("Human only", why="Instructors and other authorised graders grade everything: a person answers for every grade and no student work goes to an AI service, but staff carry the full grading load.")
upd("Course rubric + marked examples", why="Course-specific criteria with marked examples give every grader, human or AI, the same reference points, at a preparation cost.")
upd("Every course at once", why="AI grading starts in every course at once: the widest relief, but any bias repeats across every course and computing use is highest.")
upd("Limited appeal", why="One written request is allowed: a narrow remedy that takes little staff time.")
upd("Disclose AI use", why="Students are told AI was involved, but not how: they can ask questions, and instructors spend some time answering them.")

upd("Standardized rubric", because="A shared rubric improves consistency (Accuracy +5) but cannot reflect every course's aims or writing conventions, so writers whose strengths it does not describe may be marked down (Fairness \u22125). Treating this as no fairer than general criteria is a calibration choice the group approved.")


# v1.21: course-module concepts added to the rules they support (Topics 5 and 6)
ADD = {
 "AI feedback only, no grade": "AIE (human oversight)",
 "AI suggests, instructor decides": "AIE (human oversight)",
 "AI grades automatically (low-stakes)": "AIE (accountability, human oversight)",
 "None": "AIE (accountability)",
 "Random spot-checks": "AIE (human oversight)",
 "Every grade checked": "AIE (human oversight)",
 "Spot-checks + bias audit with corrective review": "AIE (fairness)",
 "No disclosure": "AIE (transparency)",
 "Disclose AI use": "AIE (transparency)",
 "Full explanation": "AIE (transparency)",
 "No appeal of AI grades": "AIE (transparency: questioning decisions)",
 "Open appeal, human review": "AIE (transparency: questioning decisions)",
 "Named work to public AI": "AIE (privacy)",
 "Licensed service, data agreement": "AIE (privacy)",
 "Pseudonymized submissions (secure ID mapping)": "AIE (privacy)",
 "Every course at once": "DEP",
 "Large-enrolment courses only": "DEP",
 "One-term pilot": "DEP",
}
XADD = {"IR1": "AIE (accountability, human oversight)", "IR3a": "AIE (transparency)", "IR3b": "AIE (transparency)",
        "IR4a": "AIE (fairness) · DEP", "IR4b": "AIE (fairness) · DEP"}
for k, v in ADD.items(): O[k]["concepts"] = O[k]["concepts"] + " · " + v
for k, v in XADD.items(): X[k]["concepts"] = X[k]["concepts"] + " · " + v
basis = {}
for d in m.DEC:
    for o in m.DEC[d]: assert o in O, o
data = dict(indicators=indicators, concepts=concepts, decisions=[], interactions=[])
ex = {}
for d, opts in m.DEC.items():
    dd = dict(name=d, about=decision_meta[d], applies=("Always" if d not in m.GATED else ("Only when AI suggests or grades" if d in m.GRADE_ONLY else "Only when AI is used")), options=[])
    for o, e in opts.items():
        meta = O[o]
        dd["options"].append(dict(name=o, effects={k: v for k, v in e.items() if v}, **{"tag": "Reasoned", **meta}))
    data["decisions"].append(dd)
for i, pair, _, e in m.X:
    data["interactions"].append(dict(id=i, pair=pair, effects=e, tag="Reasoned", **{("if" if k == "if_" else k): v for k, v in X[i].items()}))
data["presets"] = {
 "High-automation configuration": dict(zip(m.D, ["AI grades automatically (low-stakes)","None","No disclosure","No appeal of AI grades","General criteria","Named work to public AI","Every course at once"])),
 "Assisted-review configuration": dict(zip(m.D, ["AI suggests, instructor decides","Spot-checks + bias audit with corrective review","Disclose AI use","Limited appeal","Standardized rubric","Licensed service, data agreement","Large-enrolment courses only"])),
 "Feedback-only pilot configuration": dict(zip(m.D, ["AI feedback only, no grade","Every grade checked","Full explanation","Open appeal, human review","Course rubric + marked examples","Pseudonymized submissions (secure ID mapping)","One-term pilot"])),
 "Human-grading configuration": dict(zip(m.D, ["Human only","None","No disclosure","No appeal of AI grades","Course rubric + marked examples","Licensed service, data agreement","One-term pilot"])),
}
open(os.path.join(SITE, 'data.js'), 'w', encoding='utf-8').write("/* Generated from model.py by site_data.py. Do not edit by hand. */\nwindow.WGG_DATA = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")
# reference scores for the JS test
ref = []
for p in m.pols:
    s, f = m.score(p); ref.append([p, s, f])
json.dump(ref, open(os.path.join(HERE, 'ref_scores.json'), 'w'))
print("ok", len(ref))
