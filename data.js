// Auto-generated verified skills inventory and chat log for Bluefin Insights
// Sources: people.csv, team_chat.csv (July–Sept 2026), and project_notes/*.md

const BLUEFIN_DATA = {
  generatedAt: "2026-10-01",
  skillTaxonomy: {
    SQL: "Technical",
    "Excel modelling": "Technical",
    "Power BI": "Technical",
    "Survey design": "Technical",
    Statistics: "Technical",
    Python: "Technical",
    "Machine learning": "Technical",
    "Client presenting": "Client",
    "Proposal writing": "Client",
    "Handling difficult clients": "Client",
    Banking: "Domain",
    FMCG: "Domain",
    Retail: "Domain",
    Healthcare: "Domain",
    Tamil: "Languages for fieldwork",
    Bengali: "Languages for fieldwork",
    Marathi: "Languages for fieldwork",
    "Qualitative interviewing": "Other",
    Mentoring: "Other",
    "Vendor negotiation": "Other"
  },
  levelLabels: {
    1: "Basic",
    2: "Working",
    3: "Expert"
  },
  halcyonBidRequirements: [
    {
      id: "sql_data",
      requirement: "SQL and customer data work",
      skill: "SQL",
      recommendedPrimary: "Rahul Kumar",
      backups: [
        "Arvind Pillai",
        "Farhan Qureshi"
      ],
      rationale: "Tuned Pragati's 2.1M-row loan warehouse queries and knows consumer banking schemas (M010, M161, M193)."
    },
    {
      id: "banking",
      requirement: "Banking domain knowledge",
      skill: "Banking",
      recommendedPrimary: "Rohan Mehta",
      backups: [
        "Farhan Qureshi",
        "Pooja Desai"
      ],
      rationale: "Led three banking studies including Pragati Finance and is already drafting the Halcyon outline (M192, M202)."
    },
    {
      id: "survey_design",
      requirement: "Survey design",
      skill: "Survey design",
      recommendedPrimary: "Lakshmi Narayanan",
      backups: [
        "Divya Reddy"
      ],
      rationale: "Designed Medora's questionnaire (praised as clearest by client) and leads survey QA while Devika Menon is on medical leave (M076, M147)."
    },
    {
      id: "tamil_fieldwork",
      requirement: "Tamil fieldwork",
      skill: "Tamil",
      recommendedPrimary: "Lakshmi Narayanan",
      backups: [],
      rationale: "Moderated 30 in-depth interviews in Tamil across Chennai and Coimbatore and wrote Tamil guides (M028, M130, 2026-06_medora_patient_survey_retro.md)."
    },
    {
      id: "marathi_fieldwork",
      requirement: "Marathi fieldwork",
      skill: "Marathi",
      recommendedPrimary: "Nikhil Joshi",
      backups: [],
      rationale: "Moderated all 6 rural Maharashtra focus groups and 20 interviews in Marathi for Sunleaf (M059, M087, 2026-08_sunleaf_rural_fieldwork_note.md)."
    },
    {
      id: "client_presenting",
      requirement: "Strong client presenting",
      skill: "Client presenting",
      recommendedPrimary: "Meera Rao",
      backups: [
        "Rohan Mehta",
        "Vikram Sethi"
      ],
      rationale: "Meera closed Third Cup on the spot (M142), backed by Rohan who successfully presented Pragati's readout to the CFO (M068)."
    }
  ],
  people: [
    {
      name: "Meera Rao",
      team: "Leadership",
      role: "Founder and CEO",
      manager: null,
      joined: "2014-04-01",
      status: "Active",
      skills: [
        {
          skill: "Client presenting",
          group: "Client",
          level: 3,
          evidence: [
            "M142",
            "2026-09_third_cup_survey_retro.md"
          ],
          notes: "Pitched the Third Cup founders with Harpreet's proposal; they signed on the spot."
        },
        {
          skill: "Handling difficult clients",
          group: "Client",
          level: 3,
          evidence: [
            "M050",
            "2026-08_sunleaf_rural_fieldwork_note.md"
          ],
          notes: "Joined an escalation call with Sunleaf's MD to hold scope/budget boundaries."
        },
        {
          skill: "FMCG",
          group: "Domain",
          level: 2,
          evidence: [
            "M050",
            "2026-08_sunleaf_rural_fieldwork_note.md"
          ],
          notes: "Senior relationship history with Sunleaf Foods' MD."
        }
      ]
    },
    {
      name: "Ananya Iyer",
      team: "People",
      role: "Head of People",
      manager: "Meera Rao",
      joined: "2019-02-11",
      status: "Active",
      skills: [
        {
          skill: "Mentoring",
          group: "Other",
          level: 3,
          evidence: [
            "M093",
            "M133"
          ],
          notes: "Runs quarterly stay interviews on growth paths and leads monthly mentoring circles for new joiners."
        }
      ]
    },
    {
      name: "Farhan Qureshi",
      team: "Analytics",
      role: "Head of Analytics",
      manager: "Meera Rao",
      joined: "2016-06-06",
      status: "Active",
      skills: [
        {
          skill: "SQL",
          group: "Technical",
          level: 2,
          evidence: [
            "M013"
          ],
          notes: "Spotted double-counting of restructured loans in Rahul Kumar's SQL repayment view and specified the status-code filter during review."
        },
        {
          skill: "Statistics",
          group: "Technical",
          level: 3,
          evidence: [
            "M042",
            "M068",
            "2026-07_pragati_churn_study_retro.md"
          ],
          notes: "Reviewed Pragati model calibration, fixed treatment of restructured loans, and required confidence intervals on uplift numbers that the CFO asked about."
        },
        {
          skill: "Banking",
          group: "Domain",
          level: 3,
          evidence: [
            "M013",
            "M040",
            "M042",
            "2026-07_pragati_churn_study_retro.md"
          ],
          notes: "Led analytics review on Pragati Finance consumer lending churn study and attended executive client lunch."
        },
        {
          skill: "Mentoring",
          group: "Other",
          level: 3,
          evidence: [
            "M006",
            "M107",
            "M152",
            "M180"
          ],
          notes: "Coaches junior analysts (Kabir) to focus on deliverables and structured one-pagers, and holds quarterly learning 1-to-1s."
        }
      ]
    },
    {
      name: "Vikram Sethi",
      team: "Client Delivery",
      role: "Head of Client Delivery",
      manager: "Meera Rao",
      joined: "2017-01-09",
      status: "Active",
      skills: [
        {
          skill: "Client presenting",
          group: "Client",
          level: 3,
          evidence: [
            "M173"
          ],
          notes: "Presented Rangoli's quarterly review to client stakeholders."
        },
        {
          skill: "Handling difficult clients",
          group: "Client",
          level: 3,
          evidence: [
            "M173"
          ],
          notes: "Defended returns methodology for half an hour under client challenge using store data until accepted."
        },
        {
          skill: "Proposal writing",
          group: "Client",
          level: 2,
          evidence: [
            "M178"
          ],
          notes: "Reviewed and sharpened pricing and methodology on Harpreet's Shikhar Classes phase 2 proposal."
        },
        {
          skill: "Retail",
          group: "Domain",
          level: 3,
          evidence: [
            "M021",
            "M079",
            "M167",
            "M173",
            "2026-07_rangoli_dashboard_handover.md"
          ],
          notes: "Led client delivery and multi-year renewal for Rangoli Threads (ethnic-wear retail brand)."
        }
      ]
    },
    {
      name: "Devika Menon",
      team: "Research",
      role: "Research Manager",
      manager: "Meera Rao",
      joined: "2015-08-03",
      status: "On leave",
      skills: [
        {
          skill: "Survey design",
          group: "Technical",
          level: 2,
          evidence: [
            "M071",
            "2026-06_medora_patient_survey_retro.md"
          ],
          notes: "Reviewed Medora questionnaire (designed by Lakshmi) and ran a team survey design review clinic."
        },
        {
          skill: "Healthcare",
          group: "Domain",
          level: 3,
          evidence: [
            "2026-06_medora_patient_survey_retro.md"
          ],
          notes: "Led Medora Diagnostics patient-experience study and wrote the clinical-context report section."
        },
        {
          skill: "Mentoring",
          group: "Other",
          level: 2,
          evidence: [
            "M071"
          ],
          notes: "Ran a Thursday survey design review clinic for Lakshmi and Divya."
        }
      ]
    },
    {
      name: "Rahul Kumar",
      team: "Analytics",
      role: "Senior Analyst",
      manager: "Farhan Qureshi",
      joined: "2020-07-01",
      status: "Active",
      skills: [
        {
          skill: "SQL",
          group: "Technical",
          level: 3,
          evidence: [
            "M010",
            "M014",
            "M091",
            "M161",
            "2026-07_pragati_churn_study_retro.md",
            "2026-09_shikhar_enquiry_funnel_note.md"
          ],
          notes: "Built warehouse extracts joining disbursements to repayments, tuned repayment views 3x faster (2.1M rows), and cleaned messy multi-format date exports."
        },
        {
          skill: "Python",
          group: "Technical",
          level: 2,
          evidence: [
            "M014",
            "2026-07_pragati_churn_study_retro.md"
          ],
          notes: "Wrote automated Python row-count validation checks against monthly totals."
        },
        {
          skill: "Excel modelling",
          group: "Technical",
          level: 2,
          evidence: [
            "M136",
            "2026-09_shikhar_enquiry_funnel_note.md"
          ],
          notes: "Diagnosed and fixed lookup formula errors in Kabir's Shikhar funnel Excel model."
        },
        {
          skill: "Banking",
          group: "Domain",
          level: 2,
          evidence: [
            "M010",
            "M161",
            "M193",
            "2026-07_pragati_churn_study_retro.md"
          ],
          notes: "Hands-on experience with Pragati Finance's loan warehouse tables across personal, gold, and two-wheeler loans."
        },
        {
          skill: "Mentoring",
          group: "Other",
          level: 2,
          evidence: [
            "M157",
            "M159"
          ],
          notes: "Onboarded intern Rahul Kapoor with database connection details and starter SQL join queries."
        }
      ]
    },
    {
      name: "Sneha Ghosh",
      team: "Analytics",
      role: "Analyst",
      manager: "Farhan Qureshi",
      joined: "2023-01-16",
      status: "Active",
      skills: [
        {
          skill: "Power BI",
          group: "Technical",
          level: 3,
          evidence: [
            "M022",
            "M055",
            "M101",
            "M168",
            "M183",
            "2026-07_rangoli_dashboard_handover.md"
          ],
          notes: "Designed, built, and maintained multi-version Rangoli Threads Power BI dashboards including store-level drill-downs."
        },
        {
          skill: "SQL",
          group: "Technical",
          level: 2,
          evidence: [
            "M055",
            "2026-07_rangoli_dashboard_handover.md"
          ],
          notes: "Wrote custom returns queries to split returns by store."
        },
        {
          skill: "Retail",
          group: "Domain",
          level: 2,
          evidence: [
            "M055",
            "M101",
            "M183",
            "2026-07_rangoli_dashboard_handover.md"
          ],
          notes: "Built and iterated sales, top styles, and returns analytics for Rangoli Threads."
        }
      ]
    },
    {
      name: "Kabir Malhotra",
      team: "Analytics",
      role: "Analyst",
      manager: "Farhan Qureshi",
      joined: "2024-03-04",
      status: "Active",
      skills: [
        {
          skill: "Excel modelling",
          group: "Technical",
          level: 2,
          evidence: [
            "M125",
            "M136",
            "2026-07_pragati_churn_study_retro.md",
            "2026-09_shikhar_enquiry_funnel_note.md"
          ],
          notes: "Prepared Pragati readout summary tables and built the Shikhar funnel Excel model (required lookup fix from Rahul Kumar)."
        },
        {
          skill: "Machine learning",
          group: "Technical",
          level: 1,
          evidence: [
            "M179",
            "M181",
            "2026-09_shikhar_enquiry_funnel_note.md"
          ],
          notes: "Drafted a one-page scoping proposal for an enrolment-prediction model; pairing with Pooja Desai to build it (no production ML delivered yet)."
        }
      ]
    },
    {
      name: "Rahul Kapoor",
      team: "Analytics",
      role: "Intern",
      manager: "Farhan Qureshi",
      joined: "2026-09-07",
      status: "Active",
      skills: [
        {
          skill: "SQL",
          group: "Technical",
          level: 1,
          evidence: [
            "M156",
            "M159"
          ],
          notes: "Joined Sept 2026; learning basic SQL joins using a starter query from Rahul Kumar."
        },
        {
          skill: "Excel modelling",
          group: "Technical",
          level: 1,
          evidence: [
            "M206",
            "2026-09_shikhar_enquiry_funnel_note.md"
          ],
          notes: "Built a simple first Excel summary dashboard of enquiries by centre for Shikhar Classes."
        }
      ]
    },
    {
      name: "Pooja Desai",
      team: "Analytics",
      role: "Analyst",
      manager: "Farhan Qureshi",
      joined: "2022-05-02",
      status: "Active",
      skills: [
        {
          skill: "Python",
          group: "Technical",
          level: 3,
          evidence: [
            "M041",
            "M108",
            "M114",
            "2026-07_pragati_churn_study_retro.md"
          ],
          notes: "Built, version-controlled, and packaged the production monthly Python churn scoring pipeline for Pragati Finance."
        },
        {
          skill: "Machine learning",
          group: "Technical",
          level: 3,
          evidence: [
            "M004",
            "M041",
            "M044",
            "2026-07_pragati_churn_study_retro.md"
          ],
          notes: "Built and evaluated logistic regression and gradient boosting models (AUC 0.81), balancing accuracy with client explainability."
        },
        {
          skill: "Statistics",
          group: "Technical",
          level: 2,
          evidence: [
            "M041",
            "M042",
            "2026-07_pragati_churn_study_retro.md"
          ],
          notes: "Conducted holdout validation, feature importance analysis, and calibration/confidence interval updates."
        },
        {
          skill: "Banking",
          group: "Domain",
          level: 2,
          evidence: [
            "M041",
            "M068",
            "M210",
            "2026-07_pragati_churn_study_retro.md"
          ],
          notes: "Modeled borrower churn drivers (missed EMIs, top-up loans) for consumer lender Pragati Finance."
        },
        {
          skill: "Mentoring",
          group: "Other",
          level: 2,
          evidence: [
            "M044",
            "M160",
            "M181"
          ],
          notes: "Explained SQL joins to intern Rahul Kapoor and is mentoring Kabir Malhotra on predictive modelling."
        }
      ]
    },
    {
      name: "Arvind Pillai",
      team: "Analytics",
      role: "Data Engineer",
      manager: "Farhan Qureshi",
      joined: "2021-03-15",
      status: "Active",
      skills: [
        {
          skill: "SQL",
          group: "Technical",
          level: 3,
          evidence: [
            "M023",
            "M080",
            "M141",
            "M170",
            "2026-07_rangoli_dashboard_handover.md"
          ],
          notes: "Built SQL views on Rangoli order tables and manages automated nightly 2 a.m. ETL refreshes."
        },
        {
          skill: "Python",
          group: "Technical",
          level: 1,
          evidence: [
            "M109"
          ],
          notes: "Wrote a small Python scheduler wrapper to trigger Pooja's packaged Pragati scoring pipeline."
        }
      ]
    },
    {
      name: "Lakshmi Narayanan",
      team: "Research",
      role: "Senior Research Associate",
      manager: "Devika Menon",
      joined: "2019-06-17",
      status: "Active",
      skills: [
        {
          skill: "Survey design",
          group: "Technical",
          level: 3,
          evidence: [
            "M027",
            "M076",
            "2026-06_medora_patient_survey_retro.md",
            "2026-09_third_cup_survey_retro.md"
          ],
          notes: "Designed Medora's questionnaire (praised by client as clearest seen) and caught double-barrelled questions in Divya's Third Cup survey."
        },
        {
          skill: "Qualitative interviewing",
          group: "Other",
          level: 3,
          evidence: [
            "M117",
            "M130",
            "M174",
            "2026-06_medora_patient_survey_retro.md",
            "2026-09_third_cup_survey_retro.md"
          ],
          notes: "Drafted discussion guides and conducted 30 in-depth interviews for Medora plus in-café interviews for Third Cup."
        },
        {
          skill: "Tamil",
          group: "Languages for fieldwork",
          level: 3,
          evidence: [
            "M028",
            "M130",
            "M174",
            "2026-06_medora_patient_survey_retro.md"
          ],
          notes: "Conducted 30 patient interviews in Tamil across Chennai and Coimbatore and authored Tamil discussion guides."
        },
        {
          skill: "Healthcare",
          group: "Domain",
          level: 2,
          evidence: [
            "M027",
            "M174",
            "M204",
            "2026-06_medora_patient_survey_retro.md"
          ],
          notes: "Lead researcher executing Medora Diagnostics patient-experience study and follow-up wave."
        },
        {
          skill: "Mentoring",
          group: "Other",
          level: 2,
          evidence: [
            "M076",
            "2026-06_medora_patient_survey_retro.md"
          ],
          notes: "Trained two local field interviewers, reviewed transcripts, and reviews Divya Reddy's survey scripts."
        }
      ]
    },
    {
      name: "Nikhil Joshi",
      team: "Research",
      role: "Research Associate",
      manager: "Devika Menon",
      joined: "2025-02-03",
      status: "Active",
      skills: [
        {
          skill: "Qualitative interviewing",
          group: "Other",
          level: 2,
          evidence: [
            "M034",
            "M087",
            "2026-08_sunleaf_rural_fieldwork_note.md"
          ],
          notes: "Moderated 6 focus group discussions and conducted 20 in-depth rural interviews across Nashik, Satara, and Latur."
        },
        {
          skill: "Marathi",
          group: "Languages for fieldwork",
          level: 3,
          evidence: [
            "M059",
            "M087",
            "M203",
            "2026-08_sunleaf_rural_fieldwork_note.md"
          ],
          notes: "Moderated all 6 rural Maharashtra focus groups and 20 interviews in Marathi."
        },
        {
          skill: "FMCG",
          group: "Domain",
          level: 2,
          evidence: [
            "M034",
            "M087",
            "2026-08_sunleaf_rural_fieldwork_note.md"
          ],
          notes: "Executed rural packaged-foods fieldwork for Sunleaf Foods."
        }
      ]
    },
    {
      name: "Aisha Khan",
      team: "Research",
      role: "Research Associate",
      manager: "Devika Menon",
      joined: "2022-08-08",
      status: "Active",
      skills: [
        {
          skill: "Qualitative interviewing",
          group: "Other",
          level: 3,
          evidence: [
            "M052",
            "M151",
            "2026-07_rangoli_dashboard_handover.md",
            "2026-09_third_cup_survey_retro.md"
          ],
          notes: "Ran 120 store intercepts in Delhi/Jaipur for Rangoli, conducted Third Cup café interviews, and coded qualitative verbatims."
        },
        {
          skill: "Retail",
          group: "Domain",
          level: 2,
          evidence: [
            "M052",
            "2026-07_rangoli_dashboard_handover.md"
          ],
          notes: "Gathered in-store shopper insights on kurta sizing and returns across six Rangoli outlets."
        }
      ]
    },
    {
      name: "Sourav Banerjee",
      team: "Research",
      role: "Research Associate",
      manager: "Devika Menon",
      joined: "2021-11-01",
      status: "Active",
      skills: [
        {
          skill: "Qualitative interviewing",
          group: "Other",
          level: 2,
          evidence: [
            "M102",
            "M165",
            "2026-08_sunleaf_rural_fieldwork_note.md"
          ],
          notes: "Ran 12 in-depth interviews in Kolkata and translated moderator guides and transcripts."
        },
        {
          skill: "Bengali",
          group: "Languages for fieldwork",
          level: 3,
          evidence: [
            "M057",
            "M102",
            "M165",
            "2026-08_sunleaf_rural_fieldwork_note.md"
          ],
          notes: "Conducted all Kolkata interviews in Bengali and translated guides/transcripts."
        },
        {
          skill: "FMCG",
          group: "Domain",
          level: 1,
          evidence: [
            "M057",
            "M102",
            "2026-08_sunleaf_rural_fieldwork_note.md"
          ],
          notes: "Executed Kolkata leg of Sunleaf Foods packaged-snacks study."
        }
      ]
    },
    {
      name: "Divya Reddy",
      team: "Research",
      role: "Research Executive",
      manager: "Devika Menon",
      joined: "2024-07-01",
      status: "Active",
      skills: [
        {
          skill: "Survey design",
          group: "Technical",
          level: 2,
          evidence: [
            "M075",
            "M077",
            "M135",
            "2026-06_medora_patient_survey_retro.md",
            "2026-09_third_cup_survey_retro.md"
          ],
          notes: "Scripted branching and skip logic for Medora (1,200 completes) and Third Cup (1,140 completes) online surveys under senior review."
        }
      ]
    },
    {
      name: "Rohan Mehta",
      team: "Client Delivery",
      role: "Client Manager",
      manager: "Vikram Sethi",
      joined: "2018-09-03",
      status: "Active",
      skills: [
        {
          skill: "Client presenting",
          group: "Client",
          level: 3,
          evidence: [
            "M068",
            "M192",
            "2026-07_pragati_churn_study_retro.md"
          ],
          notes: "Presented Pragati churn readout to the CFO and secured Q4 monthly scoring commitment."
        },
        {
          skill: "Proposal writing",
          group: "Client",
          level: 3,
          evidence: [
            "M062",
            "M202",
            "2026-07_pragati_churn_study_retro.md"
          ],
          notes: "Wrote the Pragati proposal, reworked Third Cup's scope and pricing table, and is drafting the Halcyon proposal outline."
        },
        {
          skill: "Banking",
          group: "Domain",
          level: 3,
          evidence: [
            "M009",
            "M068",
            "M192",
            "2026-07_pragati_churn_study_retro.md"
          ],
          notes: "Led three banking/lending projects including Pragati Finance (personal, gold, and two-wheeler loan churn)."
        }
      ]
    },
    {
      name: "Kavya Nair",
      team: "Client Delivery",
      role: "Client Manager",
      manager: "Vikram Sethi",
      joined: "2020-01-20",
      status: "Active",
      skills: [
        {
          skill: "Handling difficult clients",
          group: "Client",
          level: 3,
          evidence: [
            "M049",
            "M103",
            "2026-08_sunleaf_rural_fieldwork_note.md"
          ],
          notes: "Managed three scope changes in a month while holding Sunleaf's budget, and won over a sceptical brand head using verbatim evidence."
        },
        {
          skill: "Client presenting",
          group: "Client",
          level: 2,
          evidence: [
            "M103"
          ],
          notes: "Presented Sunleaf topline findings to client leadership."
        },
        {
          skill: "FMCG",
          group: "Domain",
          level: 3,
          evidence: [
            "M049",
            "M103",
            "M162",
            "2026-08_sunleaf_rural_fieldwork_note.md"
          ],
          notes: "Client lead on Sunleaf Foods rural study and follow-up."
        },
        {
          skill: "Mentoring",
          group: "Other",
          level: 2,
          evidence: [
            "M140"
          ],
          notes: "Coached Associate Siddharth Jain on executive presentation framing after his Third Cup readout."
        }
      ]
    },
    {
      name: "Harpreet Kaur",
      team: "Client Delivery",
      role: "Associate Client Manager",
      manager: "Vikram Sethi",
      joined: "2022-04-04",
      status: "Active",
      skills: [
        {
          skill: "Proposal writing",
          group: "Client",
          level: 2,
          evidence: [
            "M061",
            "M142",
            "M177",
            "M209",
            "2026-09_shikhar_enquiry_funnel_note.md",
            "2026-09_third_cup_survey_retro.md"
          ],
          notes: "Drafted winning proposals for Third Cup (3 priced options) and Shikhar Classes phase 2, reviewed by senior managers."
        }
      ]
    },
    {
      name: "Siddharth Jain",
      team: "Client Delivery",
      role: "Associate",
      manager: "Vikram Sethi",
      joined: "2025-06-02",
      status: "Active",
      skills: [
        {
          skill: "Client presenting",
          group: "Client",
          level: 1,
          evidence: [
            "M139",
            "M140",
            "2026-09_third_cup_survey_retro.md"
          ],
          notes: "Delivered interim findings presentation to Third Cup's operations head; noted feeling nervous and received coaching from Kavya."
        },
        {
          skill: "Excel modelling",
          group: "Technical",
          level: 1,
          evidence: [
            "M029",
            "M033"
          ],
          notes: "Learning pivot tables with Neha Agarwal to summarise Third Cup responses; self-described as slow."
        }
      ]
    },
    {
      name: "Zoya Siddiqui",
      team: "Client Delivery",
      role: "Insights Designer",
      manager: "Vikram Sethi",
      joined: "2024-05-13",
      status: "Active",
      skills: [
        {
          skill: "Power BI",
          group: "Technical",
          level: 2,
          evidence: [
            "M138",
            "2026-07_rangoli_dashboard_handover.md"
          ],
          notes: "Rebuilt and restyled Rangoli monthly Power BI report pages to match client brand guidelines."
        }
      ]
    },
    {
      name: "Neha Agarwal",
      team: "Operations",
      role: "Finance and Operations Manager",
      manager: "Meera Rao",
      joined: "2017-10-02",
      status: "Active",
      skills: [
        {
          skill: "Excel modelling",
          group: "Technical",
          level: 3,
          evidence: [
            "M030",
            "M031",
            "M124",
            "2026-09_third_cup_survey_retro.md"
          ],
          notes: "Built Bluefin's standard three-scenario project costing model in Excel and is regarded as the office Excel expert."
        },
        {
          skill: "Vendor negotiation",
          group: "Other",
          level: 3,
          evidence: [
            "M121",
            "2026-09_third_cup_survey_retro.md"
          ],
          notes: "Negotiated Third Cup panel vendor rates down 22% (from Rs 180 to Rs 140 per complete) via quarterly commitment."
        },
        {
          skill: "Mentoring",
          group: "Other",
          level: 2,
          evidence: [
            "M031",
            "M033"
          ],
          notes: "Trained Associate Siddharth Jain on building Excel pivot tables."
        }
      ]
    },
    {
      name: "Manoj Yadav",
      team: "Operations",
      role: "Field Operations Coordinator",
      manager: "Neha Agarwal",
      joined: "2018-03-12",
      status: "Active",
      skills: [
        {
          skill: "Vendor negotiation",
          group: "Other",
          level: 3,
          evidence: [
            "M035",
            "M088",
            "M119",
            "2026-06_medora_patient_survey_retro.md",
            "2026-08_sunleaf_rural_fieldwork_note.md"
          ],
          notes: "Contracted Chennai and Pune field agencies, negotiated 12% off per-interview rates, and drove a 9% quarterly drop in field costs."
        }
      ]
    },
    {
      name: "Priya Sharma",
      team: "People",
      role: "HR Executive",
      manager: "Ananya Iyer",
      joined: "2023-07-03",
      status: "Active",
      skills: []
    },
    {
      name: "Thomas D'Souza",
      team: "Operations",
      role: "IT and Admin Executive",
      manager: "Neha Agarwal",
      joined: "2016-11-21",
      status: "Active",
      skills: []
    }
  ],
  chatMessages: [
{
      id: "M001",
      timestamp: "2026-07-01 09:12",
      channel: "general",
      author: "Meera R.",
      message: "Good morning all. Q2 numbers are in: our best quarter since 2022. Thank you, every one of you. Town hall on Friday at 4."
    },
    {
      id: "M002",
      timestamp: "2026-07-01 09:30",
      channel: "general",
      author: "Thomas D.",
      message: "The second-floor printer is fixed. Please stop printing to the third floor."
    },
    {
      id: "M003",
      timestamp: "2026-07-01 10:05",
      channel: "analytics",
      author: "Farhan Q.",
      message: "Pragati Finance want the churn readout moved to 22 July. Pooja, does that work for the model?"
    },
    {
      id: "M004",
      timestamp: "2026-07-01 10:20",
      channel: "analytics",
      author: "Pooja D.",
      message: "Yes. The gradient boosting version is beating the logistic baseline on the holdout set, so I'll present both and explain the trade-off."
    },
    {
      id: "M005",
      timestamp: "2026-07-01 11:02",
      channel: "analytics",
      author: "Kabir M.",
      message: "Have you all seen the new paper on transformer-based churn prediction? We should be doing this for every client. I can take a look this week!"
    },
    {
      id: "M006",
      timestamp: "2026-07-01 11:15",
      channel: "analytics",
      author: "Farhan Q.",
      message: "Kabir, let's get the Pragati summary tables done first."
    },
    {
      id: "M007",
      timestamp: "2026-07-01 11:16",
      channel: "analytics",
      author: "Kabir M.",
      message: "On it 👍"
    },
    {
      id: "M008",
      timestamp: "2026-07-01 13:10",
      channel: "random",
      author: "Zoya S.",
      message: "Whose tiffin is in the fridge with the blue lid? It's been there since Thursday."
    },
    {
      id: "M009",
      timestamp: "2026-07-02 09:41",
      channel: "client-delivery",
      author: "Rohan M.",
      message: "Pragati's CFO wants churn segmented by loan product: personal loans, gold loans and two-wheeler loans. I've told them we'll split it in the readout."
    },
    {
      id: "M010",
      timestamp: "2026-07-02 09:55",
      channel: "analytics",
      author: "Rahul K.",
      message: "Rohan, I've added loan product to the extract. The query joins disbursements to repayments on account ID, so we can see which product churns first. Runs in about four minutes on their warehouse."
    },
    {
      id: "M011",
      timestamp: "2026-07-02 10:20",
      channel: "client-delivery",
      author: "Kavya N.",
      message: "Sunleaf kick-off call moved to Friday 11 a.m."
    },
    {
      id: "M012",
      timestamp: "2026-07-02 14:30",
      channel: "research",
      author: "Lakshmi N.",
      message: "Medora transcripts are all uploaded to the shared drive."
    },
    {
      id: "M013",
      timestamp: "2026-07-02 15:10",
      channel: "analytics",
      author: "Farhan Q.",
      message: "Rahul, the repayment view double-counts restructured loans. Add a filter on the status code before you send anything to Pragati."
    },
    {
      id: "M014",
      timestamp: "2026-07-02 15:25",
      channel: "analytics",
      author: "Rahul K.",
      message: "Good catch. Fixed, and I wrote a small Python check that compares row counts against their monthly totals so it can't creep back in."
    },
    {
      id: "M015",
      timestamp: "2026-07-02 17:45",
      channel: "random",
      author: "Siddharth J.",
      message: "Anyone up for badminton on Saturday morning?"
    },
    {
      id: "M016",
      timestamp: "2026-07-03 11:00",
      channel: "research",
      author: "Aisha K.",
      message: "Can someone share the Rangoli store list? I need the Jaipur addresses."
    },
    {
      id: "M017",
      timestamp: "2026-07-03 11:05",
      channel: "research",
      author: "Harpreet K.",
      message: "Sent it to you on email."
    },
    {
      id: "M018",
      timestamp: "2026-07-03 15:55",
      channel: "general",
      author: "Ananya I.",
      message: "Reminder: town hall today at 4. Snacks courtesy of Thomas."
    },
    {
      id: "M019",
      timestamp: "2026-07-03 16:05",
      channel: "random",
      author: "Thomas D.",
      message: "Samosas have arrived. Fair warning, they will not last."
    },
    {
      id: "M020",
      timestamp: "2026-07-06 09:05",
      channel: "general",
      author: "Priya S.",
      message: "Payslips for June are out. Ping me if anything looks wrong."
    },
    {
      id: "M021",
      timestamp: "2026-07-06 10:12",
      channel: "client-delivery",
      author: "Vikram S.",
      message: "Rangoli Threads loved the brand tracker pilot. They want the full dashboard live by the end of July."
    },
    {
      id: "M022",
      timestamp: "2026-07-06 10:30",
      channel: "analytics",
      author: "Sneha G.",
      message: "I'll build the Rangoli dashboard in Power BI. Arvind, can you set up a nightly refresh from their sales data?"
    },
    {
      id: "M023",
      timestamp: "2026-07-06 10:41",
      channel: "analytics",
      author: "Arvind P.",
      message: "Yes. I'll write SQL views on top of their order tables and schedule the load for 2 a.m."
    },
    {
      id: "M024",
      timestamp: "2026-07-06 18:20",
      channel: "random",
      author: "Kavya N.",
      message: "Monsoon traffic on the expressway is unreal today. Working from home tomorrow."
    },
    {
      id: "M025",
      timestamp: "2026-07-07 09:40",
      channel: "client-delivery",
      author: "Harpreet K.",
      message: "Rangoli asked for an invoice with their new GST number. Neha, can you reissue?"
    },
    {
      id: "M026",
      timestamp: "2026-07-07 10:10",
      channel: "client-delivery",
      author: "Neha A.",
      message: "Done, reissued this morning."
    },
    {
      id: "M027",
      timestamp: "2026-07-07 12:00",
      channel: "research",
      author: "Devika M.",
      message: "Lovely work on the Medora final report, Lakshmi. The client called the questionnaire the clearest they've seen."
    },
    {
      id: "M028",
      timestamp: "2026-07-07 12:10",
      channel: "research",
      author: "Lakshmi N.",
      message: "Thank you! Coimbatore was the hardest. The older patients opened up much more once we switched fully to Tamil."
    },
    {
      id: "M029",
      timestamp: "2026-07-08 09:30",
      channel: "client-delivery",
      author: "Siddharth J.",
      message: "Quick one: can anyone show me how to do pivot tables? I need to summarise the Third Cup responses by city and I'm stuck."
    },
    {
      id: "M030",
      timestamp: "2026-07-08 09:44",
      channel: "client-delivery",
      author: "Harpreet K.",
      message: "Siddharth, ask Neha. She's the Excel wizard."
    },
    {
      id: "M031",
      timestamp: "2026-07-08 10:02",
      channel: "general",
      author: "Neha A.",
      message: "Siddharth, come by at 3 and I'll walk you through pivots."
    },
    {
      id: "M032",
      timestamp: "2026-07-08 12:30",
      channel: "random",
      author: "Sourav B.",
      message: "Lunch order from the Bengali place, anyone? Closing the list at 12:45."
    },
    {
      id: "M033",
      timestamp: "2026-07-08 15:40",
      channel: "client-delivery",
      author: "Siddharth J.",
      message: "Thanks Neha, pivots finally make sense. Still very slow at them though."
    },
    {
      id: "M034",
      timestamp: "2026-07-09 11:20",
      channel: "research",
      author: "Nikhil J.",
      message: "Sunleaf have confirmed the rural study: Nashik, Satara and Latur, 36 interviews and 6 group discussions. Manoj, can you line up the field agencies?"
    },
    {
      id: "M035",
      timestamp: "2026-07-09 11:35",
      channel: "research",
      author: "Manoj Y.",
      message: "Will do. I'll get quotes from two agencies in Pune and push for a better per-interview rate this time."
    },
    {
      id: "M036",
      timestamp: "2026-07-09 16:00",
      channel: "general",
      author: "Ananya I.",
      message: "Fire drill on Wednesday at 11. Please actually leave the building this time."
    },
    {
      id: "M037",
      timestamp: "2026-07-10 09:15",
      channel: "analytics",
      author: "Arvind P.",
      message: "The shared drive will be read-only from 8 p.m. tonight for the backup."
    },
    {
      id: "M038",
      timestamp: "2026-07-10 17:20",
      channel: "random",
      author: "Kabir M.",
      message: "Weekend project: I'm going to fine-tune a large language model on cricket commentary. Will report back."
    },
    {
      id: "M039",
      timestamp: "2026-07-10 17:25",
      channel: "random",
      author: "Sourav B.",
      message: "Report back on the cricket, not the model 😄"
    },
{
      id: "M040",
      timestamp: "2026-07-13 09:00",
      channel: "general",
      author: "Meera R.",
      message: "Client lunch with Pragati's CEO on Thursday. Rohan and Farhan, please join."
    },
    {
      id: "M041",
      timestamp: "2026-07-13 10:00",
      channel: "analytics",
      author: "Pooja D.",
      message: "Pragati churn model update: AUC is 0.81 on the holdout set. Top drivers are missed EMIs in the first three months and top-up loans. Notebook is in the Pragati folder. Farhan, can you sanity-check the feature importance before Thursday?"
    },
    {
      id: "M042",
      timestamp: "2026-07-13 10:40",
      channel: "analytics",
      author: "Farhan Q.",
      message: "Checked. Calibration looks good, but please add confidence intervals on the uplift numbers. The CFO will ask."
    },
    {
      id: "M043",
      timestamp: "2026-07-13 11:05",
      channel: "analytics",
      author: "Kabir M.",
      message: "We should try a neural network for this! Deep learning would definitely push the AUC higher."
    },
    {
      id: "M044",
      timestamp: "2026-07-13 11:20",
      channel: "analytics",
      author: "Pooja D.",
      message: "Maybe, but with 18,000 accounts a simpler model is easier to explain to the client. Happy to walk you through the notebook if you're interested, Kabir."
    },
    {
      id: "M045",
      timestamp: "2026-07-13 14:30",
      channel: "client-delivery",
      author: "Zoya S.",
      message: "Does anyone have the Rangoli logo in a higher resolution?"
    },
    {
      id: "M046",
      timestamp: "2026-07-13 14:40",
      channel: "client-delivery",
      author: "Vikram S.",
      message: "Check the brand folder. If it's not there, ask their marketing team."
    },
    {
      id: "M047",
      timestamp: "2026-07-14 10:00",
      channel: "research",
      author: "Divya R.",
      message: "Is the Third Cup survey going to include Hindi as well as English?"
    },
    {
      id: "M048",
      timestamp: "2026-07-14 10:12",
      channel: "research",
      author: "Devika M.",
      message: "Yes, both. Translation is with the agency."
    },
    {
      id: "M049",
      timestamp: "2026-07-14 15:00",
      channel: "client-delivery",
      author: "Kavya N.",
      message: "Sunleaf have changed the brief again: they now want price perception added to the rural study. Third change in a month. I'm on a call with their marketing head at 4 to agree scope, and I'll hold the line on budget."
    },
    {
      id: "M050",
      timestamp: "2026-07-14 15:20",
      channel: "client-delivery",
      author: "Meera R.",
      message: "Kavya, if they push again, loop me in. I've dealt with their MD before and he responds to a firm no."
    },
    {
      id: "M051",
      timestamp: "2026-07-15 09:15",
      channel: "general",
      author: "Priya S.",
      message: "Reminder: please submit your August leave plans by Friday."
    },
    {
      id: "M052",
      timestamp: "2026-07-15 12:30",
      channel: "research",
      author: "Aisha K.",
      message: "Rangoli store intercepts are done: 120 shoppers across six stores in Delhi and Jaipur. Strong theme on fit and sizing for kurtas, and people hate the returns process."
    },
    {
      id: "M053",
      timestamp: "2026-07-15 17:30",
      channel: "random",
      author: "Kabir M.",
      message: "Who's watching the match tonight? Office screen in the meeting room?"
    },
    {
      id: "M054",
      timestamp: "2026-07-16 09:20",
      channel: "general",
      author: "Thomas D.",
      message: "New laptops for the Research team arrive on Monday. I'll set them up by Tuesday."
    },
    {
      id: "M055",
      timestamp: "2026-07-16 10:10",
      channel: "analytics",
      author: "Sneha G.",
      message: "First version of the Rangoli dashboard is up: sales by region, top styles, and returns by reason. I wrote the returns query myself so we can split by store. Feedback welcome before I tidy the visuals."
    },
    {
      id: "M056",
      timestamp: "2026-07-17 11:30",
      channel: "client-delivery",
      author: "Rohan M.",
      message: "Pragati readout is in the calendar for 22 July, 3 p.m. Deck review on the 20th."
    },
    {
      id: "M057",
      timestamp: "2026-07-17 14:00",
      channel: "research",
      author: "Sourav B.",
      message: "Sunleaf want a small Kolkata leg too. I can run those interviews in Bengali next week."
    },
    {
      id: "M058",
      timestamp: "2026-07-17 14:05",
      channel: "research",
      author: "Devika M.",
      message: "Thanks Sourav. Nikhil, you've got Maharashtra covered?"
    },
    {
      id: "M059",
      timestamp: "2026-07-17 14:12",
      channel: "research",
      author: "Nikhil J.",
      message: "Yes. I'll moderate the Marathi group discussions myself and brief the local recruiters."
    },
    {
      id: "M060",
      timestamp: "2026-07-20 09:10",
      channel: "general",
      author: "Priya S.",
      message: "Reminder: health insurance renewal forms are due on Friday."
    },
    {
      id: "M061",
      timestamp: "2026-07-20 11:00",
      channel: "client-delivery",
      author: "Harpreet K.",
      message: "Proposal for the Third Cup customer survey is drafted: three options, all priced. Rohan, could you review the scope section?"
    },
    {
      id: "M062",
      timestamp: "2026-07-20 11:30",
      channel: "client-delivery",
      author: "Rohan M.",
      message: "Looks strong. I tightened the scope, reworked the pricing table and added a timeline slide. Send it."
    },
    {
      id: "M063",
      timestamp: "2026-07-20 13:00",
      channel: "random",
      author: "Manoj Y.",
      message: "Back from Pune. The vada pav near the agency office is worth the trip on its own."
    },
    {
      id: "M064",
      timestamp: "2026-07-21 10:30",
      channel: "research",
      author: "Sourav B.",
      message: "Kolkata recruitment is on track. Ten of twelve slots filled."
    },
    {
      id: "M065",
      timestamp: "2026-07-21 16:45",
      channel: "random",
      author: "Divya R.",
      message: "Anyone else's laptop fan sounding like a jet engine today?"
    },
    {
      id: "M066",
      timestamp: "2026-07-21 16:50",
      channel: "random",
      author: "Thomas D.",
      message: "Divya, bring it to me tomorrow morning. I'll clean it out."
    },
    {
      id: "M067",
      timestamp: "2026-07-22 09:00",
      channel: "analytics",
      author: "Farhan Q.",
      message: "Team lunch on Friday to celebrate Pragati, assuming the readout goes well."
    },
    {
      id: "M068",
      timestamp: "2026-07-22 18:30",
      channel: "client-delivery",
      author: "Rohan M.",
      message: "Pragati readout done. Their CFO asked about confidence intervals in the first ten minutes, so thank you Farhan. Pooja's model got a lot of interest; they want it running monthly by Q4."
    },
    {
      id: "M069",
      timestamp: "2026-07-23 09:20",
      channel: "analytics",
      author: "Farhan Q.",
      message: "Great result, team. Pooja, nicely done on the model."
    },
    {
      id: "M070",
      timestamp: "2026-07-23 15:00",
      channel: "client-delivery",
      author: "Kavya N.",
      message: "Sunleaf want the topline by 7 August. Tight but doable."
    },
    {
      id: "M071",
      timestamp: "2026-07-24 11:00",
      channel: "research",
      author: "Devika M.",
      message: "Lakshmi and Divya: survey design clinic on Thursday. Bring a questionnaire you're working on and we'll pull it apart together."
    },
    {
      id: "M072",
      timestamp: "2026-07-24 16:30",
      channel: "random",
      author: "Divya R.",
      message: "The coffee machine is making that noise again."
    },
    {
      id: "M073",
      timestamp: "2026-07-24 16:35",
      channel: "random",
      author: "Thomas D.",
      message: "Service visit booked for Monday. Tea only until then."
    },
    {
      id: "M074",
      timestamp: "2026-07-27 09:30",
      channel: "general",
      author: "Meera R.",
      message: "Board meeting on Wednesday. I'll be offline most of the day."
    },
    {
      id: "M075",
      timestamp: "2026-07-27 11:00",
      channel: "research",
      author: "Divya R.",
      message: "Third Cup survey is scripted and soft-launched. Skip logic for non-coffee drinkers is working now."
    },
    {
      id: "M076",
      timestamp: "2026-07-27 11:20",
      channel: "research",
      author: "Lakshmi N.",
      message: "Divya, I looked over it. Question 14 is double-barrelled: it asks about price and quality together. Split it before full launch?"
    },
    {
      id: "M077",
      timestamp: "2026-07-27 11:24",
      channel: "research",
      author: "Divya R.",
      message: "Good catch, fixing now."
    },
    {
      id: "M078",
      timestamp: "2026-07-28 11:00",
      channel: "research",
      author: "Nikhil J.",
      message: "Leaving for Nashik tomorrow, back on the 1st. Reachable on phone in the evenings."
    },
    {
      id: "M079",
      timestamp: "2026-07-28 15:00",
      channel: "client-delivery",
      author: "Vikram S.",
      message: "Rangoli dashboard went live today. Client is very happy."
    },
    {
      id: "M080",
      timestamp: "2026-07-28 15:30",
      channel: "analytics",
      author: "Sneha G.",
      message: "Dashboard is live. Arvind's nightly refresh worked first time, which never happens 😄"
    },
    {
      id: "M081",
      timestamp: "2026-07-29 10:00",
      channel: "client-delivery",
      author: "Siddharth J.",
      message: "Third Cup want to see sample questions before the full launch. Sending them today."
    },
    {
      id: "M082",
      timestamp: "2026-07-29 12:00",
      channel: "general",
      author: "Meera R.",
      message: "Shout-out to the Rangoli team for getting the dashboard live on time."
    },
    {
      id: "M083",
      timestamp: "2026-07-30 10:00",
      channel: "general",
      author: "Ananya I.",
      message: "Our skills register is now nearly two years old. I'll send round an update form next month. Please fill it in!"
    },
    {
      id: "M084",
      timestamp: "2026-07-30 15:45",
      channel: "analytics",
      author: "Rahul K.",
      message: "Anyone else seeing slow queries on the shared warehouse this afternoon?"
    },
    {
      id: "M085",
      timestamp: "2026-07-30 15:50",
      channel: "analytics",
      author: "Arvind P.",
      message: "Yes, the backup is running early. Should clear in an hour."
    },
    {
      id: "M086",
      timestamp: "2026-07-31 17:00",
      channel: "random",
      author: "Kavya N.",
      message: "Sunleaf brief is finally locked. Celebratory chai at 5?"
    },
    {
      id: "M087",
      timestamp: "2026-08-03 09:30",
      channel: "research",
      author: "Nikhil J.",
      message: "Back from Satara. The groups went well; the women's evening group was far more open about price than the men's."
    },
    {
      id: "M088",
      timestamp: "2026-08-03 09:45",
      channel: "research",
      author: "Manoj Y.",
      message: "The Pune agency agreed to 12% off the per-interview rate if we commit to the Latur leg too. I've said yes."
    },
    {
      id: "M089",
      timestamp: "2026-08-03 10:30",
      channel: "general",
      author: "Priya S.",
      message: "Independence Day on the 15th is a holiday. Office closed."
    },
    {
      id: "M090",
      timestamp: "2026-08-04 09:00",
      channel: "client-delivery",
      author: "Vikram S.",
      message: "Client review meeting every Monday at 10 from now on. Please keep your updates to two minutes."
    },
    {
      id: "M091",
      timestamp: "2026-08-04 10:15",
      channel: "analytics",
      author: "Rahul K.",
      message: "Shikhar Classes sent their enquiry export. It's a mess: three date formats in one column. I've written a cleaning query and will share the view tomorrow."
    },
    {
      id: "M092",
      timestamp: "2026-08-04 12:15",
      channel: "random",
      author: "Zoya S.",
      message: "Birthday cake for Harpreet at 4 in the pantry!"
    },
    {
      id: "M093",
      timestamp: "2026-08-04 16:00",
      channel: "general",
      author: "Ananya I.",
      message: "Stay interviews with all the analysts are done for this quarter. Main themes are workload and growth paths. I'll share an anonymised summary with team heads."
    },
    {
      id: "M094",
      timestamp: "2026-08-04 16:10",
      channel: "random",
      author: "Harpreet K.",
      message: "Thank you all, that was lovely 🎂"
    },
    {
      id: "M095",
      timestamp: "2026-08-05 11:00",
      channel: "client-delivery",
      author: "Vikram S.",
      message: "Rangoli's founder asked who built the dashboard. I said I did, it was simpler than explaining the whole team 😅 Anyway, she wants to extend the contract."
    },
    {
      id: "M096",
      timestamp: "2026-08-05 11:10",
      channel: "client-delivery",
      author: "Zoya S.",
      message: "😬"
    },
    {
      id: "M097",
      timestamp: "2026-08-05 15:00",
      channel: "research",
      author: "Lakshmi N.",
      message: "Can someone book meeting room 2 for the Third Cup debrief on Friday?"
    },
    {
      id: "M098",
      timestamp: "2026-08-05 15:05",
      channel: "research",
      author: "Priya S.",
      message: "Booked, 2 to 4 p.m."
    },
    {
      id: "M099",
      timestamp: "2026-08-06 09:30",
      channel: "analytics",
      author: "Kabir M.",
      message: "Does anyone have the Pragati readout deck? I need a chart from it."
    },
    {
      id: "M100",
      timestamp: "2026-08-06 09:35",
      channel: "analytics",
      author: "Pooja D.",
      message: "It's in the Pragati folder under 'final'."
    },
    {
      id: "M101",
      timestamp: "2026-08-06 14:00",
      channel: "analytics",
      author: "Sneha G.",
      message: "For the record, the Rangoli dashboard is on version 3 now. Added the returns drill-down they asked for."
    },
    {
      id: "M102",
      timestamp: "2026-08-06 15:20",
      channel: "research",
      author: "Sourav B.",
      message: "Kolkata interviews done: 12, all in Bengali. Translated transcripts by Thursday."
    },
    {
      id: "M103",
      timestamp: "2026-08-07 10:00",
      channel: "client-delivery",
      author: "Kavya N.",
      message: "Sunleaf topline presented this morning. Their brand head pushed back hard on the price findings, but we walked through the verbatims and he came round."
    },
    {
      id: "M104",
      timestamp: "2026-08-07 18:00",
      channel: "random",
      author: "Rohan M.",
      message: "Friday quiz night at the place on Golf Course Road. Teams of four."
    },
    {
      id: "M105",
      timestamp: "2026-08-10 09:15",
      channel: "general",
      author: "Neha A.",
      message: "Please submit July expense claims by Wednesday. Late claims roll into next month."
    },
    {
      id: "M106",
      timestamp: "2026-08-10 12:00",
      channel: "analytics",
      author: "Kabir M.",
      message: "Spent the weekend reading about agentic AI. We could replace half our survey work with agents. Happy to lead this!"
    },
    {
      id: "M107",
      timestamp: "2026-08-10 12:15",
      channel: "analytics",
      author: "Farhan Q.",
      message: "Kabir, write me one page on a specific use case and we'll talk."
    },
    {
      id: "M108",
      timestamp: "2026-08-11 09:30",
      channel: "analytics",
      author: "Pooja D.",
      message: "Pragati want the churn model scored monthly. I've packaged the Python pipeline so Arvind can schedule it."
    },
    {
      id: "M109",
      timestamp: "2026-08-11 10:00",
      channel: "analytics",
      author: "Arvind P.",
      message: "Got it. I've written a small Python wrapper so it runs in the same scheduler as the Rangoli refresh."
    },
    {
      id: "M110",
      timestamp: "2026-08-11 14:20",
      channel: "client-delivery",
      author: "Kavya N.",
      message: "Sunleaf paid the first invoice. Small miracles."
    },
    {
      id: "M111",
      timestamp: "2026-08-12 10:00",
      channel: "research",
      author: "Nikhil J.",
      message: "Latur interviews start Thursday. Manoj, the agency has confirmed the recruiters."
    },
    {
      id: "M112",
      timestamp: "2026-08-12 10:15",
      channel: "research",
      author: "Manoj Y.",
      message: "Yes, confirmed this morning."
    },
    {
      id: "M113",
      timestamp: "2026-08-12 16:00",
      channel: "client-delivery",
      author: "Harpreet K.",
      message: "Tried running Pooja's script to regenerate the Pragati charts and managed to delete the output folder. Sure, I'm the Python expert now 😂 Pooja, I'm so sorry."
    },
    {
      id: "M114",
      timestamp: "2026-08-12 16:10",
      channel: "analytics",
      author: "Pooja D.",
      message: "No harm done, it's all in version control. I'll rerun it."
    },
    {
      id: "M115",
      timestamp: "2026-08-13 11:00",
      channel: "research",
      author: "Aisha K.",
      message: "I need to take the rest of the week off. My father was admitted to hospital last night. I'll be on my phone for anything urgent."
    },
    {
      id: "M116",
      timestamp: "2026-08-13 11:05",
      channel: "research",
      author: "Devika M.",
      message: "Of course, Aisha. Take whatever time you need. Lakshmi, can you cover the Third Cup interviews?"
    },
    {
      id: "M117",
      timestamp: "2026-08-13 11:20",
      channel: "research",
      author: "Lakshmi N.",
      message: "Yes, I'll take them."
    },
    {
      id: "M118",
      timestamp: "2026-08-14 11:00",
      channel: "general",
      author: "Ananya I.",
      message: "Happy Independence Day in advance, everyone. Enjoy the long weekend."
    },
    {
      id: "M119",
      timestamp: "2026-08-17 10:00",
      channel: "general",
      author: "Neha A.",
      message: "Field costs for the quarter are down 9%, mostly thanks to the renegotiated agency rates. Thanks Manoj."
    },
    {
      id: "M120",
      timestamp: "2026-08-18 09:30",
      channel: "analytics",
      author: "Sneha G.",
      message: "Out on Thursday for a family wedding. Back Friday."
    },
    {
      id: "M121",
      timestamp: "2026-08-18 14:00",
      channel: "client-delivery",
      author: "Neha A.",
      message: "The Third Cup panel vendor wanted Rs 180 per complete. I got them to Rs 140 by moving to a quarterly contract."
    },
    {
      id: "M122",
      timestamp: "2026-08-19 10:45",
      channel: "client-delivery",
      author: "Siddharth J.",
      message: "Third Cup want the interim findings on the 27th."
    },
    {
      id: "M123",
      timestamp: "2026-08-19 11:30",
      channel: "random",
      author: "Thomas D.",
      message: "Wi-Fi password changes on Monday. New one will be on the board."
    },
    {
      id: "M124",
      timestamp: "2026-08-19 15:00",
      channel: "client-delivery",
      author: "Neha A.",
      message: "I've updated the project costing model in Excel: staffing by grade, field costs by city, and three scenarios. Use it for every new quote please."
    },
    {
      id: "M125",
      timestamp: "2026-08-20 10:00",
      channel: "analytics",
      author: "Kabir M.",
      message: "Shikhar funnel model is done in Excel: enquiry to demo class to enrolment, by centre and month. Rahul, I used your cleaned data."
    },
    {
      id: "M126",
      timestamp: "2026-08-20 10:30",
      channel: "analytics",
      author: "Rahul K.",
      message: "Nice. The drop between demo class and enrolment at the Noida centre is huge."
    },
    {
      id: "M127",
      timestamp: "2026-08-20 15:00",
      channel: "general",
      author: "Meera R.",
      message: "Reminder: quarterly business review on 2 September. Team heads, please send me your slides by the 30th."
    },
    {
      id: "M128",
      timestamp: "2026-08-21 18:00",
      channel: "random",
      author: "Divya R.",
      message: "Third weekend in a row on Third Cup. I'm exhausted and honestly a bit fed up."
    },
    {
      id: "M129",
      timestamp: "2026-08-21 18:10",
      channel: "random",
      author: "Thomas D.",
      message: "Hang in there Divya. Chai's on me on Monday."
    },
    {
      id: "M130",
      timestamp: "2026-08-24 09:30",
      channel: "research",
      author: "Lakshmi N.",
      message: "Devika, for the Medora follow-up I've drafted the discussion guide in English and Tamil. Both are uploaded."
    },
    {
      id: "M131",
      timestamp: "2026-08-24 12:00",
      channel: "random",
      author: "Aisha K.",
      message: "Thank you all for the kind messages last week. Back now and catching up."
    },
    {
      id: "M132",
      timestamp: "2026-08-25 10:00",
      channel: "general",
      author: "Ananya I.",
      message: "The skills register update form is out. Please fill it in by 5 September."
    },
    {
      id: "M133",
      timestamp: "2026-08-25 10:30",
      channel: "general",
      author: "Ananya I.",
      message: "Also: our mentoring circles start next week. Every new joiner gets a buddy and a monthly hour with me."
    },
    {
      id: "M134",
      timestamp: "2026-08-25 16:00",
      channel: "client-delivery",
      author: "Rohan M.",
      message: "Pragati want a short note on how the monthly scoring will work. I'll draft it with Pooja."
    },
    {
      id: "M135",
      timestamp: "2026-08-26 09:10",
      channel: "research",
      author: "Divya R.",
      message: "Third Cup survey closes on Friday. 1,140 completes so far."
    },
    {
      id: "M136",
      timestamp: "2026-08-26 13:00",
      channel: "analytics",
      author: "Rahul K.",
      message: "Kabir, your funnel model was pulling the wrong month for the Gurugram centre. Fixed the lookup and sent it back."
    },
    {
      id: "M137",
      timestamp: "2026-08-27 09:30",
      channel: "general",
      author: "Priya S.",
      message: "Ganesh Chaturthi on the 14th of September is an optional holiday. Let me know if you're taking it."
    },
    {
      id: "M138",
      timestamp: "2026-08-27 11:00",
      channel: "client-delivery",
      author: "Zoya S.",
      message: "Rebuilt the Rangoli monthly report pages in Power BI with their brand colours and a cleaner layout."
    },
    {
      id: "M139",
      timestamp: "2026-08-27 16:00",
      channel: "client-delivery",
      author: "Siddharth J.",
      message: "Presented the Third Cup interim findings to their ops head. Nervous, but it went okay."
    },
    {
      id: "M140",
      timestamp: "2026-08-28 12:00",
      channel: "client-delivery",
      author: "Kavya N.",
      message: "Good job, Siddharth. Next time lead with the one number they care about."
    },
    {
      id: "M141",
      timestamp: "2026-08-28 15:00",
      channel: "analytics",
      author: "Arvind P.",
      message: "Rangoli refresh failed last night: their server was down. Reran it this morning, all fine."
    },
    {
      id: "M142",
      timestamp: "2026-08-28 17:30",
      channel: "client-delivery",
      author: "Meera R.",
      message: "Pitched the Third Cup founders today with Harpreet's proposal. They signed on the spot."
    },
    {
      id: "M143",
      timestamp: "2026-08-31 10:00",
      channel: "client-delivery",
      author: "Harpreet K.",
      message: "Shikhar want to meet next week about phase 2. Any preference on days?"
    },
    {
      id: "M144",
      timestamp: "2026-08-31 17:30",
      channel: "random",
      author: "Kabir M.",
      message: "Update on the cricket language model: still installing things 😅"
    },
    {
      id: "M145",
      timestamp: "2026-09-01 09:00",
      channel: "general",
      author: "Meera R.",
      message: "Welcome back from the weekend. Busy month ahead."
    },
    {
      id: "M146",
      timestamp: "2026-09-01 12:30",
      channel: "random",
      author: "Kabir M.",
      message: "New café opened downstairs. The cold coffee is excellent."
    },
    {
      id: "M147",
      timestamp: "2026-09-02 10:00",
      channel: "research",
      author: "Devika M.",
      message: "Team, I'll be on medical leave from 7 September for a minor surgery and recovery. Back mid-November, all being well. Lakshmi will run research while I'm out."
    },
    {
      id: "M148",
      timestamp: "2026-09-02 10:05",
      channel: "research",
      author: "Lakshmi N.",
      message: "Wishing you a quick recovery, Devika. We'll keep things running."
    },
    {
      id: "M149",
      timestamp: "2026-09-02 10:30",
      channel: "general",
      author: "Ananya I.",
      message: "Devika is out from 7 September. Please route research questions to Lakshmi."
    },
    {
      id: "M150",
      timestamp: "2026-09-02 15:00",
      channel: "general",
      author: "Meera R.",
      message: "Quarterly review went well. Thank you, team heads."
    },
    {
      id: "M151",
      timestamp: "2026-09-03 10:15",
      channel: "research",
      author: "Aisha K.",
      message: "Third Cup verbatims are coded. Sharing the theme sheet with Lakshmi today."
    },
    {
      id: "M152",
      timestamp: "2026-09-03 11:00",
      channel: "analytics",
      author: "Farhan Q.",
      message: "One-to-ones with each of you this week. Bring one thing you want to learn this quarter."
    },
    {
      id: "M153",
      timestamp: "2026-09-04 17:00",
      channel: "random",
      author: "Siddharth J.",
      message: "Badminton is on again Saturday. 7 a.m., same court."
    },
    {
      id: "M154",
      timestamp: "2026-09-07 09:00",
      channel: "general",
      author: "Priya S.",
      message: "Please welcome Rahul Kapoor, who joins Analytics as an intern today! Rahul is a final-year economics student with us for three months."
    },
    {
      id: "M155",
      timestamp: "2026-09-07 09:20",
      channel: "analytics",
      author: "Farhan Q.",
      message: "Welcome, Rahul! We now have two Rahul K.s, so please use full names in threads."
    },
    {
      id: "M156",
      timestamp: "2026-09-07 11:00",
      channel: "analytics",
      author: "Rahul K.",
      message: "Hi everyone! Quick question: how do I connect to the Shikhar database? And is there a guide to SQL joins? I've only done the basics in college."
    },
    {
      id: "M157",
      timestamp: "2026-09-07 11:15",
      channel: "analytics",
      author: "Rahul K.",
      message: "Welcome! I'll send you the connection details and a starter query. Joins are easier than they look."
    },
    {
      id: "M158",
      timestamp: "2026-09-08 09:30",
      channel: "general",
      author: "Thomas D.",
      message: "Rahul Kapoor's laptop is ready. Rahul, collect it from my desk."
    },
    {
      id: "M159",
      timestamp: "2026-09-08 14:00",
      channel: "analytics",
      author: "Rahul K.",
      message: "Thanks Rahul! The starter query worked. What's the difference between a LEFT JOIN and an INNER JOIN again?"
    },
    {
      id: "M160",
      timestamp: "2026-09-08 14:20",
      channel: "analytics",
      author: "Pooja D.",
      message: "Rahul, INNER keeps only rows that match in both tables. LEFT keeps every row from the first table, matched or not."
    },
    {
      id: "M161",
      timestamp: "2026-09-09 10:00",
      channel: "analytics",
      author: "Rahul K.",
      message: "Pragati scoring job ran overnight: 2.1 million rows, no failures. I also tuned the repayment view; it's three times faster now."
    },
    {
      id: "M162",
      timestamp: "2026-09-09 16:20",
      channel: "client-delivery",
      author: "Kavya N.",
      message: "Sunleaf want a Kolkata follow-up. Details tomorrow."
    },
    {
      id: "M163",
      timestamp: "2026-09-10 10:50",
      channel: "research",
      author: "Kavya N.",
      message: "Sunleaf want a quick follow-up in Kolkata. Sneha, could you help with the Bengali transcripts?"
    },
    {
      id: "M164",
      timestamp: "2026-09-10 11:00",
      channel: "research",
      author: "Sneha G.",
      message: "Ha, my Bengali is limited to ordering fish at my grandmother's. Sourav is the one you want."
    },
    {
      id: "M165",
      timestamp: "2026-09-10 11:30",
      channel: "research",
      author: "Sourav B.",
      message: "I'll take it, Kavya. Same moderator guide as last time, translated."
    },
    {
      id: "M166",
      timestamp: "2026-09-11 10:00",
      channel: "general",
      author: "Neha A.",
      message: "August invoices are all out. Thank you for the quick sign-offs."
    },
    {
      id: "M167",
      timestamp: "2026-09-11 15:00",
      channel: "client-delivery",
      author: "Vikram S.",
      message: "Rangoli have renewed for another year and want two more dashboards. Great news."
    },
    {
      id: "M168",
      timestamp: "2026-09-11 15:20",
      channel: "analytics",
      author: "Sneha G.",
      message: "Happy to build the new Rangoli dashboards. Can we get the store-level returns data this time?"
    },
    {
      id: "M169",
      timestamp: "2026-09-14 09:00",
      channel: "random",
      author: "Zoya S.",
      message: "Happy Ganesh Chaturthi to everyone celebrating!"
    },
    {
      id: "M170",
      timestamp: "2026-09-14 10:00",
      channel: "analytics",
      author: "Arvind P.",
      message: "Sneha, I haven't touched Power BI since my last job, so I'll leave the visuals to you and handle the data model in SQL."
    },
    {
      id: "M171",
      timestamp: "2026-09-15 10:30",
      channel: "research",
      author: "Divya R.",
      message: "Medora follow-up recruitment has started in Chennai."
    },
    {
      id: "M172",
      timestamp: "2026-09-15 12:00",
      channel: "general",
      author: "Neha A.",
      message: "Someone asked if I can pull the Shikhar numbers myself. I haven't written SQL since 2019, so please ask Rahul Kumar!"
    },
    {
      id: "M173",
      timestamp: "2026-09-15 14:30",
      channel: "client-delivery",
      author: "Vikram S.",
      message: "Presented Rangoli's quarterly review today. They challenged our returns numbers for half an hour; we held our ground with the store data and they accepted it."
    },
    {
      id: "M174",
      timestamp: "2026-09-16 09:30",
      channel: "research",
      author: "Lakshmi N.",
      message: "Weekly research update: Third Cup qual is complete, Sunleaf Kolkata follow-up in progress (Sourav), Medora follow-up interviews start 1 October in Chennai. I'll moderate those myself."
    },
    {
      id: "M175",
      timestamp: "2026-09-16 11:15",
      channel: "client-delivery",
      author: "Siddharth J.",
      message: "Third Cup final report sent. They want a call next week."
    },
    {
      id: "M176",
      timestamp: "2026-09-17 09:45",
      channel: "general",
      author: "Priya S.",
      message: "Reminder: please update your emergency contact details in the HR portal."
    },
    {
      id: "M177",
      timestamp: "2026-09-17 14:00",
      channel: "client-delivery",
      author: "Harpreet K.",
      message: "Shikhar Classes phase 2 proposal is drafted: enquiry tracking plus counsellor training. Vikram, your review please."
    },
    {
      id: "M178",
      timestamp: "2026-09-17 17:00",
      channel: "client-delivery",
      author: "Vikram S.",
      message: "Reviewed it. Sharpened the pricing section and cut the methodology to one page. Good to go."
    },
    {
      id: "M179",
      timestamp: "2026-09-18 11:00",
      channel: "analytics",
      author: "Kabir M.",
      message: "Farhan, here's my one-pager on using machine learning to predict which Shikhar enquiries will enrol."
    },
    {
      id: "M180",
      timestamp: "2026-09-18 11:20",
      channel: "analytics",
      author: "Farhan Q.",
      message: "Thanks Kabir. Pooja, could you look at this? You've built this kind of model before."
    },
    {
      id: "M181",
      timestamp: "2026-09-18 11:30",
      channel: "analytics",
      author: "Pooja D.",
      message: "Sure. The Pragati churn approach would transfer well. Kabir, let's pair on it, you can drive and I'll review."
    },
    {
      id: "M182",
      timestamp: "2026-09-18 15:30",
      channel: "random",
      author: "Manoj Y.",
      message: "Field team photo from Latur, finally uploaded to the shared drive."
    },
    {
      id: "M183",
      timestamp: "2026-09-21 09:20",
      channel: "analytics",
      author: "Sneha G.",
      message: "Store-level returns data from Rangoli has arrived. Starting the new dashboards today."
    },
    {
      id: "M184",
      timestamp: "2026-09-21 13:00",
      channel: "random",
      author: "Rahul K.",
      message: "Is there a good lunch place near the office that isn't the food court?"
    },
    {
      id: "M185",
      timestamp: "2026-09-21 13:05",
      channel: "random",
      author: "Zoya S.",
      message: "The South Indian place behind the metro station. Get the podi dosa."
    },
    {
      id: "M186",
      timestamp: "2026-09-22 09:00",
      channel: "halcyon-bid",
      author: "Meera R.",
      message: "Big news: Halcyon Bank has invited us to bid for a customer-experience study across Tamil Nadu and Maharashtra. It would be the largest project we've ever run. Proposal due 8 October. This channel is for the bid team."
    },
    {
      id: "M187",
      timestamp: "2026-09-22 09:10",
      channel: "halcyon-bid",
      author: "Meera R.",
      message: "We need: SQL and data work on their customer data, banking knowledge, survey design, Tamil and Marathi fieldwork, and someone strong to present. Who do we have?"
    },
    {
      id: "M188",
      timestamp: "2026-09-22 09:30",
      channel: "halcyon-bid",
      author: "Ananya I.",
      message: "According to the skills register: Imran Sheikh for Tamil fieldwork, Devika for survey design, Tanvi Shah for SQL, and Arvind for dashboards."
    },
    {
      id: "M189",
      timestamp: "2026-09-22 09:35",
      channel: "halcyon-bid",
      author: "Farhan Q.",
      message: "Ananya, Imran left last November and Tanvi left in June last year. And Devika is on leave."
    },
    {
      id: "M190",
      timestamp: "2026-09-22 09:40",
      channel: "halcyon-bid",
      author: "Ananya I.",
      message: "Ah. That register is two years old, and half the team didn't fill in the update form either."
    },
    {
      id: "M191",
      timestamp: "2026-09-22 09:52",
      channel: "halcyon-bid",
      author: "Kabir M.",
      message: "I'd love to be on this! I could build a machine learning model to predict customer satisfaction. I've been reading a lot about it."
    },
    {
      id: "M192",
      timestamp: "2026-09-22 10:05",
      channel: "halcyon-bid",
      author: "Rohan M.",
      message: "I've led three banking projects, including Pragati. Happy to lead the client side and present."
    },
    {
      id: "M193",
      timestamp: "2026-09-22 10:10",
      channel: "halcyon-bid",
      author: "Rahul K.",
      message: "Count me in for the data work. I know Pragati's loan tables well, and Halcyon's will be similar."
    },
    {
      id: "M194",
      timestamp: "2026-09-22 10:30",
      channel: "halcyon-bid",
      author: "Meera R.",
      message: "Thanks. Who has done fieldwork in Tamil recently? And Marathi?"
    },
    {
      id: "M195",
      timestamp: "2026-09-22 11:15",
      channel: "halcyon-bid",
      author: "Vikram S.",
      message: "I can take the client relationship too, and the dashboards. I built Rangoli's."
    },
    {
      id: "M196",
      timestamp: "2026-09-22 14:00",
      channel: "general",
      author: "Ananya I.",
      message: "Diwali leave requests by 10 October, please."
    },
    {
      id: "M197",
      timestamp: "2026-09-23 09:00",
      channel: "halcyon-bid",
      author: "Ananya I.",
      message: "Meera, this is exactly why we need a live skills inventory: something that reads how people actually work, not what they wrote in a form two years ago."
    },
    {
      id: "M198",
      timestamp: "2026-09-23 09:15",
      channel: "halcyon-bid",
      author: "Farhan Q.",
      message: "As long as it doesn't read anything it shouldn't. Let's agree what it looks at before anyone builds it."
    },
    {
      id: "M199",
      timestamp: "2026-09-23 09:30",
      channel: "halcyon-bid",
      author: "Meera R.",
      message: "Agreed, let's discuss. Either way, I need names by Friday 2 October."
    },
    {
      id: "M200",
      timestamp: "2026-09-23 12:00",
      channel: "random",
      author: "Kavya N.",
      message: "Who keeps taking the good stapler from the client-delivery desk?"
    },
    {
      id: "M201",
      timestamp: "2026-09-23 12:05",
      channel: "random",
      author: "Thomas D.",
      message: "Ordered three more. Peace restored."
    },
    {
      id: "M202",
      timestamp: "2026-09-24 10:30",
      channel: "client-delivery",
      author: "Rohan M.",
      message: "Drafting the Halcyon proposal outline. Will share a skeleton by Monday."
    },
    {
      id: "M203",
      timestamp: "2026-09-24 12:00",
      channel: "research",
      author: "Nikhil J.",
      message: "Saw the Halcyon news. I ran all the Marathi groups for Sunleaf, if that helps. Not sure I'm senior enough for a bid that size though."
    },
    {
      id: "M204",
      timestamp: "2026-09-24 12:20",
      channel: "research",
      author: "Lakshmi N.",
      message: "Reminder: the Medora follow-up kit is ready for the 1 October interviews."
    },
    {
      id: "M205",
      timestamp: "2026-09-25 09:00",
      channel: "general",
      author: "Meera R.",
      message: "Halcyon have extended the proposal deadline to 12 October. Names still needed by Friday."
    },
    {
      id: "M206",
      timestamp: "2026-09-25 15:00",
      channel: "analytics",
      author: "Rahul K.",
      message: "Finished my first dashboard in Excel for the Shikhar centres! Took me all week but I'm proud of it."
    },
    {
      id: "M207",
      timestamp: "2026-09-25 15:10",
      channel: "analytics",
      author: "Kabir M.",
      message: "Nice work, Rahul!"
    },
    {
      id: "M208",
      timestamp: "2026-09-28 10:00",
      channel: "general",
      author: "Ananya I.",
      message: "If you haven't filled in the skills update form yet, please do. We need it for Halcyon."
    },
    {
      id: "M209",
      timestamp: "2026-09-28 15:30",
      channel: "client-delivery",
      author: "Harpreet K.",
      message: "Shikhar signed phase 2. Kick-off on 6 October."
    },
    {
      id: "M210",
      timestamp: "2026-09-29 10:10",
      channel: "analytics",
      author: "Pooja D.",
      message: "Pragati's first monthly scoring run is scheduled for 1 October."
    },
    {
      id: "M211",
      timestamp: "2026-09-29 11:00",
      channel: "client-delivery",
      author: "Kavya N.",
      message: "Third Cup's ops head mentioned that two outlet licences lapsed last year and they had to close for a week. Might be worth pitching them something on that."
    },
    {
      id: "M212",
      timestamp: "2026-09-29 16:00",
      channel: "random",
      author: "Priya S.",
      message: "Diwali party committee meets on Thursday. Volunteers welcome!"
    },
    {
      id: "M213",
      timestamp: "2026-09-30 11:00",
      channel: "random",
      author: "Divya R.",
      message: "Weekend plans: sleeping. That's the plan."
    },
    {
      id: "M214",
      timestamp: "2026-09-30 17:00",
      channel: "general",
      author: "Meera R.",
      message: "End of quarter. Thank you all. Halcyon names by Friday, please."
    }
  ]
};