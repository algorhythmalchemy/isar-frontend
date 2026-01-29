/**
 * Configuration for Affiliated General variant
 * This configuration defines all questions, fields, and options for the form
 */

export default {
  variantId: "affiliated_general",
  variantName: "Affiliated General",
  sections: [
    {
      id: 1,
      title: "1. Curriculum",
      group: "A. Input Attribute",
      totalQuestions: 3,
      questions: [
        {
          id: "1.1",
          type: "ratio",
          label: "1.1 Academic Enrichment",
          description:
            "1.1.1 Number of non-credit (Value-added courses) during the last three years.",
          fields: [
            { name: "totalMarks", label: "Total Score" },
            { name: "courses", label: "Number of Courses" },
          ],
          submitMapping: {
            totalMarks: "totalMarks",
            nonCreditCoursesCount: "courses",
          },
        },
        {
          id: "1.2",
          type: "optionGroup",
          label: "1.2 Guest Lectures and Seminars",
          description:
            "Number of guest lectures and seminars/workshops organized during the last three years.",
          hasTotalScore: true,
          options: [
            { key: "guestLecture", label: "Guest Lectures" },
            { key: "seminarWorkshop", label: "Seminars/Workshops" },
          ],
        },
        {
          id: "1.3",
          type: "optionGroup",
          label: "1.3 Stakeholder Feedback",
          description:
            "Number of feedback received from stakeholders during the last three years.",
          hasTotalScore: true,
          options: [
            { key: "students", label: "Students" },
            { key: "teachers", label: "Teachers" },
            { key: "employers", label: "Employers" },
            { key: "alumni", label: "Alumni" },
          ],
        },
      ],
    },
    {
      id: 2,
      title: "2. Faculty Resources",
      group: "A. Input Attribute",
      totalQuestions: 4,
      questions: [
        {
          id: "2.2.1",
          type: "percentage",
          label:
            "2.2.1 Percentage of teachers with doctoral degree and other eligibilities",
          description:
            "Percentage of full-time teachers with Ph.D./D.M./M.Ch./D.N.B (Super-speciality)/LL.D/D.Sc./D.Litt./NET/SET during the last three years.",
        },
        {
          id: "2.2.2",
          type: "percentage",
          label: "2.2.2 Average teaching experience of full-time teachers",
          description:
            "Average teaching experience of all the full-time teachers including their previous experience (latest completed academic year, in number of years).",
        },
        {
          id: "2.3.1",
          type: "percentage",
          label:
            "2.3.1 Number of full-time teachers who attended orientation programme/ faculty development programmes and/or refresher courses",
          description:
            "Number of full-time teachers who attended orientation programme/ faculty development programmes and/or refresher courses (Govt. of India programmes organized by MMTTC, AICTE, UGC, ARPIT and similar organisations), during the last three years.",
        },
        {
          id: "2.3.2",
          type: "percentage",
          label:
            "2.3.2 Number of faculty members sponsored for industrial training, social sector projects, fellowships, etc.",
          description:
            "Number of faculty members sponsored for industrial training, social sector projects, fellowships, etc. during the last three years.",
        },
      ],
    },
    {
      id: 3,
      title: "3. Infrastructure",
      group: "A. Input Attribute",
      totalQuestions: 4,
      questions: [
        {
          id: "3.1",
          type: "table",
          label: "3.1 Infrastructure Facilities",
          description:
            "Enter the number of each facility available in the institution.",
          columnLabel: "Facilities",
          hasTotalScore: true,
          categories: [
            {
              label: "Essential",
              options: [
                { key: "a", label: "Classrooms" },
                { key: "b", label: "Teaching Laboratories" },
                { key: "c", label: "Hostel" },
                { key: "d", label: "Canteen" },
                { key: "e", label: "Sports facilities" },
                { key: "f", label: "Playground" },
                {
                  key: "g",
                  label: "Separate, clean washrooms for girls and for boys",
                },
                { key: "h", label: "Potable drinking water facilities" },
                { key: "i", label: "Smart class rooms" },
              ],
            },
            {
              label: "Auxiliary",
              options: [
                { key: "j", label: "Language Lab" },
                { key: "k", label: "Gymnasium" },
                { key: "l", label: "Seminar halls" },
                { key: "m", label: "Faculty common room" },
              ],
            },
          ],
        },
        {
          id: "3.2",
          type: "percentage",
          label: "3.2 Learning Resources",
          description:
            "Percentage of expenditure on purchase/subscription of books, e-books and digital resources during last three years (INR in lakhs)",
        },
        {
          id: "3.3",
          type: "optionGroup",
          label: "3.3 Divyangjan-friendly Facilities",
          description:
            "The institution has Divyangjan-friendly, barrier-free environment facilities like:",
          hasTotalScore: true,
          options: [
            {
              key: "a",
              label:
                "Built environment with ramps/lifts and other facilities for easy access to classrooms.",
            },
            { key: "b", label: "Divyangjan-friendly washrooms" },
            {
              key: "c",
              label:
                "Signage including tactile path, lights, display boards and sign posts",
            },
            {
              key: "d",
              label:
                "Assistive technology and facilities for Divyangjan-accessible website, screen-reading software, mechanized equipment",
            },
          ],
        },
        {
          id: "3.4",
          type: "percentage",
          label: "3.4 IT Infrastructure",
          description:
            "The IT infrastructure facilities available in the institution",
        },
      ],
    },
    {
      id: 4,
      title: "4. Financial Resources & Management",
      group: "A. Input Attribute",
      totalQuestions: 3,
      questions: [
        {
          id: "4.1",
          type: "ratio",
          label: "4.1 Ratio of Revenue Income Vs Revenue Expenditure",
          fields: [
            { name: "totalMarks", label: "Total Score" },
            { name: "ratio", label: "Ratio" },
          ],
          submitMapping: {
            totalMarks: "totalMarks",
            ratio: "ratio",
          },
        },
      ],
    },

    {
      id: 5,
      title: "5. Learning & Teaching",
      group: "B. Process Attribute",
      totalQuestions: 3,
      questions: [
        {
          id: "5.1",
          type: "optionGroup",
          label: "5.1 Pedagogical Approaches",
          description: "Teaching-Learning strategies include",
          hasTotalScore: true,
          options: [
            { key: "a", label: "Individual Learning/self study" },
            { key: "b", label: "Peer teaching" },
            { key: "c", label: "Problem-based Learning" },
          ],
        },

        {
          id: "5.2",
          type: "optionGroup",
          label: "5.2 Learning Management System",
          description:
            "Effective use of the Institution’s LMS is reflected through the following",
          hasTotalScore: true,
          options: [
            { key: "a", label: "Sharing teaching materials" },
            { key: "b", label: "Discussion forum and chat rooms" },
            { key: "c", label: "Submission of Assignments" },
            { key: "d", label: "Assessment of outcomes" },
          ],
        },

        {
          id: "5.3",
          type: "percentage",
          label: "5.3 Internships, Projects, etc.",
          description:
            "Percentage of students undertaking projects, internships and on-the-job-training (OJT) during the last three yearsPercentage of expenditure on purchase/subscription of books, e-books and digital resources during last three years (INR in lakhs)",
        },

        {
          id: "5.4",
          type: "optionGroup",
          label: "5.4 Support for Differential Learning include:",
          description:
            "Effective use of the Institution’s LMS is reflected through the following",
          hasTotalScore: true,
          options: [
            { key: "a", label: "Remedial Teaching" },
            { key: "b", label: "Bridge Courses" },
            { key: "c", label: "Language Proficiency Courses" },
            {
              key: "d",
              label: "Teaching and writing examinations in Bhartiya Bhashas",
            },
            { key: "e", label: "Providing textbooks in Bhartiya Bhashas" },
          ],
        },
      ],
    },

    {
      id: 6,
      title: "6. Extended Curricular Engagements",
      group: "B. Process Attribute",
      totalQuestions: 9,
      questions: [
        {
          id: "6.1",
          type: "optionGroup",
          label: "6.1 Domain-related Clubs and Activities",
          description: "Institution has established domain-related Clubs",
          hasTotalScore: true,
          options: [
            { key: "a", label: "Domain Clubs" },
            {
              key: "b",
              label:
                "Hackathons, Workshops, Seminars, any other activities conducted by the clubs",
            },
            {
              key: "c",
              label:
                "Participation of other institutions in such activities conducted by the clubs",
            },
            {
              key: "d",
              label:
                "Involvement of Industry/Professional bodies in the activities of the clubs",
            },
          ],
        },

        {
          id: "6.2",
          type: "optionGroup",
          label: "6.2 Cultural Clubs, Activities and Festivals",
          description: "Institution has established Cultural Clubs",
          hasTotalScore: true,
          options: [
            { key: "a", label: "Cultural Clubs" },
            {
              key: "b",
              label:
                "Ek Bharat Shreshta Bharat, Cultural activities, any other activities/ festivals conducted by the clubs",
            },
            {
              key: "c",
              label:
                "Participation of other institutions in the activities of the clubs",
            },
            {
              key: "d",
              label:
                "Involvement of Cultural/Professional organisations in such activities of the clubs",
            },
          ],
        },

        {
          id: "6.3",
          type: "optionGroup",
          label: "6.3 Mental Well-being Clubs and Activities",
          description:
            "Activities or clubs involved in promoting mental well-being for students/faculty/staff",
          hasTotalScore: true,
          options: [
            { key: "a", label: "Yoga" },
            { key: "b", label: "Counselling" },
            { key: "c", label: "Meditation" },
            { key: "d", label: "Mentoring" },
            { key: "e", label: "Availability of trained counsellors" },
          ],
        },

        {
          id: "6.4",
          type: "percentage",
          label: "6.4 Value Education",
          description:
            "Activities which focus on inculcating values, ethics, morals, etc. during the last three years.",
        },

        {
          id: "6.5",
          type: "percentage",
          label: "6.5 Sports Clubs/Teams and Activities",
          description:
            "Percentage of students who participated in sports events organized by other institutions at the Inter-Collegiate, District, State, Regional and National levels during the last three years",
        },

        //6.6
        {
          id: "6.6.1.a",
          type: "optionGroup",
          label: "6.6.1 Community Focused Social Awareness Activities",
          hasTotalScore: true,
          options: [
            { key: "a", label: "Improved gender ratio" },
            { key: "b", label: "Improved GER" },
            { key: "c", label: "Clean Village" },
            { key: "d", label: "Disease-free village" },
            { key: "e", label: "Awareness on finiteness of resources" },
            { key: "f", label: "Constitutional awareness" },
            { key: "g", label: "Eco-friendly communities/villages" },
            { key: "h", label: "Improved literacy levels" },
            { key: "i", label: "Empowered women communities" },
            { key: "j", label: "School reach-out programmes" },
            { key: "k", label: "Energy literacy awareness" },
            { key: "l", label: "Electoral literacy" },
            {
              key: "m",
              label:
                "Any other (Social awareness and impact level to be specified)",
            },
          ],
        },

        {
          id: "6.6.1.b",
          type: "optionGroup",
          label: "6.6.1 Health and Hygiene Related Activities",
          hasTotalScore: true,
          options: [
            { key: "a", label: "Medical camps" },
            { key: "b", label: "Blood donation camps" },
            { key: "c", label: "Promoting village sports" },
            { key: "d", label: "Educating rural students" },
          ],
        },

        {
          id: "6.6.2",
          type: "optionGroup",
          label: "6.6.2 Adoption of Villages",
          hasTotalScore: true,
          options: [
            { key: "a", label: "Villages adopted" },
            { key: "b", label: "Activities conducted in adopted villages" },
            { key: "c", label: "Sustained engagement outcomes" },
          ],
        },
      ],
    },

    {
      id: 7,
      title: "7. Governance and Administration",
      group: "B. Process Attribute",
      totalQuestions: 7,
      questions: [
        {
          id: "7.1",
          type: "optionGroup",
          label: "7.1 Institutional Development Plan",
          description:
            "The Institution has clearly stated its vision and mission which are aligned with the Institutional Development Plan (IDP) / strategic plan through:",
          hasTotalScore: true,
          options: [
            {
              key: "a",
              label:
                "The IDP/strategic plan along with long-term goals, Operational Goals, clearly defined milestones are widely published and hosted on the institutional website",
            },
            {
              key: "b",
              label:
                "Displaying vision and mission and quality policy in various strategic locations, on the website, brochures, and advertisements",
            },
          ],
        },

        {
          id: "7.2",
          type: "optionGroup",
          label: "7.2 Effective Leadership",
          description:
            "Effective leadership is reflected in various Institutional practices through:",
          hasTotalScore: true,
          options: [
            {
              key: "a",
              label:
                "Adequate representation of stakeholders in decision-making",
            },
            { key: "b", label: "Delegation of administrative powers" },
            { key: "c", label: "Delegation of financial powers" },
            { key: "d", label: "Effective feedback system" },
            {
              key: "e",
              label:
                "Inclusion and diversity in leadership (e.g. gender/cadre)",
            },
          ],
        },

        {
          id: "7.3",
          type: "optionGroup",
          label: "7.3 Quality Assurance System",
          description:
            "The institution has a dynamic Internal Quality Assurance Cell/System and its facets are:",
          hasTotalScore: true,
          options: [
            { key: "a", label: "IQAS/IQAC involves all relevant stakeholders" },
            {
              key: "b",
              label:
                "IQAC/IQAS intertwines its activities through various committees of the institution",
            },
            {
              key: "c",
              label:
                "IQAC/IQAS promotes quality through activities such as orientation programmes on institutional quality, seminars, workshops, etc.",
            },
            { key: "d", label: "Practice of Quality Circles" },
          ],
        },

        {
          id: "7.4",
          type: "optionGroup",
          label: "7.4 Student and Employee Welfare",
          description:
            "The Institution has effective welfare measures for teaching and non-teaching staff and other beneficiaries which include the following:",
          hasTotalScore: true,
          options: [
            {
              key: "a",
              label:
                "Subsidized interest/interest free loans for student and employee welfare",
            },
            {
              key: "b",
              label:
                "Provisions/Reservations for employees dependents in admission",
            },
            { key: "c", label: "Health and life insurance schemes" },
            {
              key: "d",
              label: "Scholarships for needy students, freeships/ fee waivers",
            },
            {
              key: "e",
              label: "CAS and other promotion avenues for faculty and staff",
            },
          ],
        },

        {
          id: "7.5",
          type: "optionGroup",
          label: "7.5 Efforts for Employability",
          hasTotalScore: true,
          options: [
            { key: "a", label: "Aptitude development" },
            { key: "b", label: "Communication development" },
            { key: "c", label: "Personality development" },
            {
              key: "d",
              label: "Life Skill workshops",
            },
            {
              key: "e",
              label:
                "Organizing pooled campus interviews / Job Fair/Placement Drives",
            },
            {
              key: "f",
              label: "Mentoring/Career counselling for Employability",
            },
            { key: "g", label: "Job-ready courses" },
          ],
        },

        {
          id: "7.6",
          type: "optionGroup",
          label: "7.6 Grievance Handling",
          description:
            "The Institution has the following redressal cells to resolve grievances",
          hasTotalScore: true,
          options: [
            { key: "a", label: "Complaints Committee" },
            { key: "b", label: "Anti Ragging Cell" },
            { key: "c", label: "Grievance Redressal Cell" },
            { key: "d", label: "Access to e-Samadhan Portal" },
            {
              key: "e",
              label: "Equal Opportunity Cells (SC/ST, OBC, Minority etc.)",
            },
          ],
        },

        {
          id: "7.7",
          type: "optionGroup",
          label: "7.7 e-Governance",
          description:
            "The Institution has implemented policy on Digital India and its e-governance activities are reflected through:",
          hasTotalScore: true,
          options: [
            { key: "a", label: "NAD implementation" },
            { key: "b", label: "ABC implementation" },
            {
              key: "c",
              label:
                "Administration including complaint management and paperless office",
            },
            {
              key: "d",
              label: "Finance and Accounts through digital systems",
            },
            {
              key: "e",
              label:
                "Use of e-governance / institutional MIS / ERP or similar platform",
            },
          ],
        },
      ],
    },

    {
      id: 8,
      title: "8. Student Outcomes",
      group: "C. Outcome Attribute",
      totalQuestions: 5,
      questions: [
        {
          id: "8.1",
          type: "percentage",
          label: "8.1 Student Enrollment",
          description:
            "Percentage of students admitted in the first year of various programmes against the sanctioned seats,during the last three years",
        },

        {
          id: "8.2",
          type: "percentage",
          label: "8.2 Pass Percentage",
          description:
            "Pass percentage of students during last three years (excluding backlog students) during the last three years",
        },

        {
          id: "8.3",
          type: "percentage",
          label: "8.3 Graduate Progression",
          description:
            "Percentage of graduates progressing to higher education/placement/employment, self-employment/entrepreneur /research and social work during the last three years",
        },

        {
          id: "8.4",
          type: "percentage",
          label:
            "8.4 Awards/Prizes/Recognitions in curricular and extended curricular areas.",
        },
      ],
    },

    {
      id: 9,
      title: "9. Research and Innovation Outcomes",
      group: "C. Outcome Attribute",
      totalQuestions: 5,
      questions: [
        {
          id: "9.1",
          type: "percentage",
          label: "9.1 External Research Grants",
          description:
            "Total grants received from government/non-government sources such as industry, corporate houses, national and international bodies (for non- govt. grants not less than Rs. 25 thousand per project) for research project during the last three years",
        },

        {
          id: "9.2",
          type: "percentage",
          label: "9.2 Research Publications",
          description:
            "Pass percentage of students during last three years (excluding backlog students) during the last three years",
        },
      ],
    },

    {
      id: 10,
      title: "10. Sustainability Outcomes and Green initiatives",
      group: "C. Outcome Attribute",
      totalQuestions: 5,
      questions: [
        {
          id: "10.1.1",
          type: "percentage",
          label: "10.1.1 Community Activities",
          description:
            "Percentage of student’s participation in community activities during the last three years",
        },

        {
          id: "10.1.2",
          type: "percentage",
          label: "10.1.2 Community Activities",
          description:
            "Percentage of community activities conducted in collaboration with industry/NGOs/ professional bodies during the last three years",
        },

        {
          id: "10.2",
          type: "optionGroup",
          label: "10.2 Water Conservation and Waste Management",
          description:
            "The institution effectively implements measures to conserve resources and manage waste through:",
          hasTotalScore: true,
          options: [
            { key: "a", label: "Rainwater Harvesting structures" },
            { key: "b", label: "Waste water recycling and management" },
            { key: "c", label: "Segregation of Solid Waste at Source" },
            { key: "d", label: "Bio-Waste Management" },
            { key: "e", label: "e-Waste Management" },
            { key: "f", label: "Paper waste recycling" },
          ],
        },

        {
          id: "10.3",
          type: "optionGroup",
          label: "10.3 Progressing towards Net Zero",
          description:
            "The facilities for alternate sources of energy and energy conservation measures in the institution include:",
          hasTotalScore: true,
          options: [
            { key: "a", label: "Solar energy" },
            { key: "b", label: "Biogas plant" },
            { key: "c", label: "Sensor-based energy conservation" },
            { key: "d", label: "Use of LED bulbs/ power efficient equipment" },
          ],
        },

        {
          id: "10.4",
          type: "optionGroup",
          label: "10.4 Green Audits and Initiatives",
          description:
            "Environmental Quality of the institution and its surrounding is regularly monitored by:",
          hasTotalScore: true,
          options: [
            { key: "a", label: "Energy Audit" },
            { key: "b", label: "Maintaining Clean and Green Campus" },
          ],
        },
      ],
    },
  ],
};
