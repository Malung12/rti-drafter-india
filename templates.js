// Curated RTI Act, 2005 templates for common Indian citizen use cases.
// Focuses on requesting existing records/documents under Section 2(f) & 2(j).

window.RTI_TEMPLATES = [
  {
    id: "blank-app",
    type: "application",
    label: "Blank Custom RTI Application",
    department: "",
    designation: "Public Information Officer (PIO)",
    subject: "Request for information under Section 6(1) of the Right to Information Act, 2005",
    context: "",
    questions: [
      "Provide certified copies of records/documents regarding [describe the specific document, file, order, or period]."
    ]
  },
  {
    id: "civic-road",
    type: "application",
    label: "Road Repair / Pothole / Civic Work Details",
    department: "Public Works Department / Municipal Corporation",
    designation: "Public Information Officer (PIO)",
    subject: "Information regarding road construction / repair work in [Area / Ward Name]",
    context: "Pertaining to road laying / resurfacing / pothole repair works carried out or sanctioned on [Road Name, Ward No.] between [Start Month/Year] and [End Month/Year].",
    questions: [
      "Provide a certified copy of the work order, sanctioned estimate, and bill of quantities (BOQ) for the above road work.",
      "Provide the name and registration details of the contractor awarded the work, the contract value, stipulated date of completion, and actual date of completion.",
      "Provide the defect liability / maintenance period stipulated in the contract agreement.",
      "Provide certified copies of the quality inspection / lab test reports and measurement book (MB) entries certifying the completed work.",
      "Provide the total amount paid to the contractor till date and copies of running/final bills cleared."
    ]
  },
  {
    id: "passport-delay",
    type: "application",
    label: "Passport Delay / Police Verification Status",
    department: "Regional Passport Office, Ministry of External Affairs",
    designation: "Central Public Information Officer (CPIO)",
    subject: "Status and file records of passport application No. [File Number]",
    context: "Pertaining to my passport application bearing File No. [File Number], submitted on [Submission Date] at [PSK/POPSK Location].",
    questions: [
      "Provide the current file status and certified copy of the complete file noting sheet relating to the above passport application.",
      "Provide the date on which police verification was initiated, the police station/unit to which it was sent, and the date on which the police verification report (if received) was received by the RPO.",
      "Provide the prescribed timeline under the Citizen's Charter for processing this category of passport application.",
      "In case any objection or deficiency is recorded on the file, provide a certified copy of the objection memo / letter issued."
    ]
  },
  {
    id: "exam-answer-sheet",
    type: "application",
    label: "Exam Answer Sheet Copy / Re-evaluation Status",
    department: "University / Examination Board",
    designation: "Public Information Officer (PIO)",
    subject: "Certified copy of evaluated answer script for Roll No. [Roll Number]",
    context: "Pertaining to [Examination Name, Month/Year], Roll No. [Roll Number], Subject Code & Name: [Subject Name].",
    questions: [
      "Provide a certified photocopy of my evaluated answer booklet for the above-mentioned subject (note: under the Supreme Court judgment in CBSE vs. Aditya Bandopadhyay, evaluated answer sheets constitute information under the RTI Act).",
      "Provide the question-wise marks awarded in the evaluation sheet and the moderation/re-totalling record, if any.",
      "Provide a certified copy of the model answer key / marking scheme used by the examiner for the above paper.",
      "Provide the name and date of completion of any pending re-evaluation / verification application filed by me (Receipt No. [Receipt No.])."
    ]
  },
  {
    id: "scholarship-delay",
    type: "application",
    label: "Scholarship / DBT Payment Delay",
    department: "Department of Social Justice / Education / Scholarship Portal",
    designation: "Public Information Officer (PIO)",
    subject: "Status of scholarship application ID [Application ID]",
    context: "Pertaining to my [Scholarship Scheme Name] application bearing ID [Application ID] for the academic year [YYYY-YY].",
    questions: [
      "Provide the current status and certified copy of the processing history / file notings of the above scholarship application.",
      "Provide the date of verification at institute, district, and state levels, and the date on which the file was forwarded for DBT disbursement.",
      "Provide details of any objection, shortfall, or bank-validation error recorded against my application.",
      "Provide the prescribed timeframe under the scheme guidelines for disbursement after final approval."
    ]
  },
  {
    id: "ration-pds",
    type: "application",
    label: "Ration Card / PDS / Welfare Scheme Delay",
    department: "Department of Food, Civil Supplies & Consumer Affairs",
    designation: "State Public Information Officer (SPIO)",
    subject: "Status of ration card application / PDS entitlement [Application No.]",
    context: "Pertaining to Ration Card application / modification request No. [Application No.] dated [Date].",
    questions: [
      "Provide the current status and certified copy of file notings related to the above application.",
      "Provide the name and designation of the official currently handling this application.",
      "Provide a certified copy of the inquiry / field verification report, if conducted.",
      "Provide the prescribed timeline under the applicable Public Service Guarantee Act / Citizen's Charter for disposal of such applications."
    ]
  },
  {
    id: "pf-pension",
    type: "application",
    label: "PF / Pension / Gratuity Settlement Delay",
    department: "EPFO / Pension & Pensioners' Welfare Office",
    designation: "Central Public Information Officer (CPIO)",
    subject: "Status of PF / Pension claim [Claim ID / PPO No.]",
    context: "Pertaining to my claim bearing Claim ID / PPO No. [Number], UAN/PF Account No. [Number], submitted on [Date].",
    questions: [
      "Provide the current processing status and a certified copy of the complete file noting sheet for the above claim.",
      "Provide the dates on which the claim moved between the dealing hand, section supervisor, and approving authority.",
      "In case the claim has been rejected or returned, provide a certified copy of the rejection letter/remarks stating the exact rule or deficiency cited.",
      "Provide the prescribed timeline under the Citizen's Charter for settling this category of claim."
    ]
  },
  {
    id: "fir-complaint",
    type: "application",
    label: "Police Complaint / FIR Action Taken Report",
    department: "Office of the Superintendent of Police / Commissioner of Police",
    designation: "Public Information Officer (PIO)",
    subject: "Action Taken Report on Complaint / FIR No. [Number]",
    context: "Pertaining to my written complaint / FIR No. [Number] dated [Date] submitted at [Police Station Name].",
    questions: [
      "Provide the daily diary / inward receipt number and date on which the above complaint was registered.",
      "Provide the name and designation of the Investigating Officer (IO) assigned to the matter.",
      "Provide a certified copy of the Action Taken Report (ATR) / status report prepared on the complaint till date (where not barred by Section 8(1)(h)).",
      "In case the complaint has been closed or transferred, provide a certified copy of the closure/transfer order."
    ]
  },
  {
    id: "municipal-building",
    type: "application",
    label: "Municipal Building Permission / Land Record",
    department: "Town Planning Department / Municipal Corporation",
    designation: "Public Information Officer (PIO)",
    subject: "Information regarding building plan approval for [Plot / Property Address]",
    context: "Pertaining to construction / building permission at [Plot No., Survey No., Locality, Ward].",
    questions: [
      "Provide a certified copy of the sanctioned building plan, commencement certificate, and occupancy certificate (if issued) for the above property.",
      "Provide the permissible Floor Space Index (FSI) / FAR, setbacks, and maximum height approved for this plot.",
      "Provide certified copies of any show-cause notices, stop-work orders, or inspection reports issued regarding deviations or complaints at this site."
    ]
  },
  {
    id: "govt-hospital",
    type: "application",
    label: "Government Hospital Medicine Stock & Facilities",
    department: "Office of the Medical Superintendent / Civil Hospital",
    designation: "Public Information Officer (PIO)",
    subject: "Information regarding availability of medicines and equipment at [Hospital Name]",
    context: "Pertaining to [Hospital Name, District] for the period from [Start Date] to [End Date].",
    questions: [
      "Provide the certified list of essential medicines mandated to be available free of cost at the hospital pharmacy.",
      "Provide the stock register summary showing procurement, receipt, and stock-out dates for [specific medicine / diagnostic test] during the above period.",
      "Provide details of sanctioned vs. filled posts of doctors, nurses, and lab technicians at the hospital as of the latest month.",
      "Provide copies of maintenance/repair requests raised for non-functional diagnostic equipment (e.g., X-ray, MRI, ultrasound) if any."
    ]
  },
  {
    id: "life-liberty-default",
    type: "life-liberty",
    label: "Urgent Life & Liberty Request (48 Hours)",
    department: "Medical / Police / District Administration",
    designation: "Public Information Officer (PIO)",
    subject: "URGENT: Request for information concerning Life or Liberty under proviso to Section 7(1) of the RTI Act, 2005",
    context: "This request directly concerns the life and/or personal liberty of [Name/Relationship] and requires a response within 48 hours under the proviso to Section 7(1).",
    urgencyReason: "Immediate risk to life/personal liberty requiring urgent release of official records within 48 hours.",
    questions: [
      "Provide a certified copy of the order/detention memo/medical treatment record dated [Date] concerning [Name].",
      "Provide the name and designation of the authority responsible for the action/custody/treatment decision."
    ]
  },
  {
    id: "appeal-no-reply",
    type: "first-appeal",
    label: "First Appeal — No Reply Within 30 Days (Deemed Refusal)",
    department: "First Appellate Authority (FAA)",
    designation: "First Appellate Authority (FAA)",
    subject: "First Appeal under Section 19(1) of the RTI Act, 2005 (Deemed Refusal)",
    appealGround: "no-reply",
    context: "No information has been provided by the PIO within the mandatory 30-day period prescribed under Section 7(1) of the RTI Act, 2005.",
    questions: [
      "Direct the PIO to furnish complete, point-wise, and certified information free of charge under Section 7(6) of the RTI Act, 2005.",
      "Pass a reasoned speaking order explaining the delay and directing strict adherence to statutory timelines."
    ]
  },
  {
    id: "appeal-incomplete",
    type: "first-appeal",
    label: "First Appeal — Incomplete / Misleading Information",
    department: "First Appellate Authority (FAA)",
    designation: "First Appellate Authority (FAA)",
    subject: "First Appeal under Section 19(1) of the RTI Act, 2005 (Incomplete Information)",
    appealGround: "incomplete",
    context: "The reply received from the PIO does not provide complete, certified, or point-wise information as sought in the original RTI application.",
    questions: [
      "Set aside the incomplete/evasive reply of the PIO and direct the PIO to furnish specific, point-wise certified records for each item requested in my original RTI application.",
      "Where any record is claimed to be unavailable, direct the PIO to specify on record whether the information was never created, weeded out (with retention schedule copy), or transferred under Section 6(3)."
    ]
  },
  {
    id: "blank-appeal",
    type: "first-appeal",
    label: "Blank Custom First Appeal",
    department: "First Appellate Authority (FAA)",
    designation: "First Appellate Authority (FAA)",
    subject: "First Appeal under Section 19(1) of the Right to Information Act, 2005",
    appealGround: "no-reply",
    context: "",
    questions: [
      "Direct the PIO to provide the requested information completely and accurately in accordance with the RTI Act, 2005."
    ]
  }
];
