import React from "react";

const NaacSurveyInstructions = () => {
  return (
    <div style={styles.container}>
      <div style={styles.borderContainer}>
        {/* Header */}
        <h1 style={styles.mainTitle}>Instructions for survey</h1>

        <p style={styles.greeting}>
          <span style={styles.boldItalic}>
            Respected Head of the Institution
          </span>
        </p>

        <p style={styles.greeting}>
          <span style={styles.boldItalic}>Greetings from NAAC.</span>
        </p>

        {/* Introduction */}
        <p style={styles.paragraph}>
          As you may be aware that the NAAC is in the process of launching
          reforms in Assessment and Accreditation as per the recommendations of
          the Dr. Radhakrishnan Committee, which is approved by the Ministry of
          Education.
        </p>

        <p style={styles.paragraph}>
          As part of the process, NAAC is conducting a survey to capture the
          feedback on the essential attributes and metrics to assess the quality
          assurance systems of the higher educational institutions. We are happy
          to inform you that your institution has been chosen to participate in
          the survey.
        </p>

        <p style={styles.paragraph}>
          Request you to please adhere to the following instructions:
        </p>

        {/* Instructions List */}
        <ol style={styles.orderedList}>
          <li style={styles.listItem}>
            It is requested to fill data for all the fields for three years (as
            applicable for academic/financial/calendar years) for each of the
            Metric.
          </li>
          <li style={styles.listItem}>
            Please be aware that your responses are considered as valuable
            inputs, therefore, kindly ensure that the data provided through the
            survey are correct and authentic.
          </li>
          <li style={styles.listItem}>
            Please refer to the following table(defining years) while filling
            the data year-wise:
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.tableHeader}>Data sought for the Year</th>
                  <th style={styles.tableHeader}>Academic year</th>
                  <th style={styles.tableHeader}>Financial year</th>
                  <th style={styles.tableHeader}>
                    Calendar year (for publications)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={styles.tableCell}>2022-23</td>
                  <td style={styles.tableCell}>June2022 to May 2023</td>
                  <td style={styles.tableCell}>April 2022 to March 2023</td>
                  <td style={styles.tableCell}>
                    January 2022 to December 2022
                  </td>
                </tr>
                <tr>
                  <td style={styles.tableCell}>2023-24</td>
                  <td style={styles.tableCell}>June2023 to May 2024</td>
                  <td style={styles.tableCell}>April 2023 to March 2024</td>
                  <td style={styles.tableCell}>
                    January 2023 to December 2023
                  </td>
                </tr>
                <tr>
                  <td style={styles.tableCell}>2024-25</td>
                  <td style={styles.tableCell}>June2024 to May 2025</td>
                  <td style={styles.tableCell}>April 2024 to March 2025</td>
                  <td style={styles.tableCell}>
                    January 2024 to December 2024
                  </td>
                </tr>
              </tbody>
            </table>
          </li>
          <li style={styles.listItem}>
            Institutions are expected to fill the data for all the three years,
            and only in case of non-availability, data for a minimum period of
            two years is required for{" "}
            <span style={{ textDecoration: "underline" }}>
              submitting the survey.
            </span>
          </li>
          <li style={styles.listItem}>
            Institutions may fill with zero in case of nonavailability of data
            for any field.
          </li>
          <li style={styles.listItem}>
            The following are the institutional categories available in the menu
            for you to choose from:
            <p style={styles.subHeading}>Types of institutions:</p>
            <p style={styles.italicText}>
              As per Dr. Radhakrishnan committee's recommendation the survey is
              considering various types of institution:
            </p>
            <ol style={styles.innerOrderedList}>
              <li style={styles.innerListItem}>
                <span style={styles.boldText}>
                  Multi-disciplinary Education and Research-Intensive
                  Institutions
                </span>
                <br />
                <span style={styles.blueText}>
                  Higher education institutions which offer multi-disciplinary
                  programmes and conduct research in multi-disciplinary areas.
                </span>
              </li>
              <li style={styles.innerListItem}>
                <span style={styles.boldText}>
                  Research-Intensive Institutions
                </span>
                <br />
                <span style={styles.blueText}>
                  The Higher education institutions who are primarily focusing
                  on research in addition to teaching.
                </span>
              </li>
              <li style={styles.innerListItem}>
                <span style={styles.boldText}>
                  Teaching-Intensive Institutions
                </span>
                <br />
                <span style={styles.blueText}>
                  The Higher education institutions who are primarily focusing
                  on teaching.
                </span>
              </li>
              <li style={styles.innerListItem}>
                <span style={styles.boldText}>
                  Community Engagement and Service-Oriented Institutions
                </span>
                <br />
                <span style={styles.blueText}>
                  The institutions whose vision, mission and areas of education
                  align with community services.
                </span>
              </li>
              <li style={styles.innerListItem}>
                <span style={styles.boldText}>
                  Rural and Remote Institutions
                </span>
                <br />
                <span style={styles.blueText}>
                  The institutions which are located in rural, remote areas and
                  face challenges due to geographical situatedness.
                </span>
              </li>
              <li style={styles.innerListItem}>
                <span style={styles.boldText}>
                  Old and Established Institutions
                </span>
                <br />
                <span style={styles.blueText}>
                  The legacy institutions which were established at least about
                  50 years ago.
                </span>
              </li>
              <li style={styles.innerListItem}>
                <span style={styles.boldText}>
                  New and Upcoming Institutions
                </span>
                <br />
                <span style={styles.blueText}>
                  The institutions which are within 10 years of establishment
                  and in their formative years.
                </span>
              </li>
              <li style={styles.innerListItem}>
                <span style={styles.boldText}>
                  Specialized Stream Institutions
                </span>
                <br />
                <span style={styles.blueText}>
                  Applicable to HEIs focused on specific disciplines such as
                  Legal Education, Teacher Education, Health Sciences, and
                  Vocational/Skill-based programs.
                </span>
              </li>
            </ol>
            <p style={styles.italicText}>
              As per the above definitions the following options are available:
            </p>
            <div style={styles.categorySection}>
              <p style={styles.categoryTitle}>a. Universities</p>
              <p style={styles.categorySubTitle}>
                General categories (appropriate option may be chosen) --
              </p>
              <ul style={styles.unorderedList}>
                <li style={styles.unorderedListItem}>• Old and Established</li>
                <li style={styles.unorderedListItem}>• New and Upcoming</li>
                <li style={styles.unorderedListItem}>
                  • Multi-disciplinary Education and Research-Intensive
                </li>
                <li style={styles.unorderedListItem}>• Teaching-Intensive</li>
                <li style={styles.unorderedListItem}>• Research-Intensive</li>
                <li style={styles.unorderedListItem}>
                  • Community Engagement & Service
                </li>
                <li style={styles.unorderedListItem}>
                  • Rural & Remote location
                </li>
              </ul>

              <p style={styles.categorySubTitle}>
                Specialized categories (appropriate discipline may be chosen) --
              </p>
              <ul style={styles.unorderedList}>
                <li style={styles.unorderedListItem}>• Skill-Intensive</li>
                <li style={styles.unorderedListItem}>• Health Sciences</li>
                <li style={styles.unorderedListItem}>• Legal Education</li>
              </ul>

              <p style={styles.categoryTitle}>b. Autonomous colleges</p>
              <p style={styles.categorySubTitle}>
                General categories (Any of the following may be chosen) --
              </p>
              <ul style={styles.unorderedList}>
                <li style={styles.unorderedListItem}>• Old and Established</li>
                <li style={styles.unorderedListItem}>• New and Upcoming</li>
                <li style={styles.unorderedListItem}>
                  • Multi-disciplinary Education and Research-Intensive
                </li>
                <li style={styles.unorderedListItem}>• Teaching-Intensive</li>
                <li style={styles.unorderedListItem}>• Research-Intensive</li>
                <li style={styles.unorderedListItem}>
                  • Community Engagement & Service
                </li>
                <li style={styles.unorderedListItem}>
                  • Rural & Remote location
                </li>
              </ul>

              <p style={styles.categoryTitle}>c. Affiliated colleges</p>
              <p style={styles.categorySubTitle}>
                General categories (Any of the following may be chosen) --
              </p>
              <ul style={styles.unorderedList}>
                <li style={styles.unorderedListItem}>• Old and Established</li>
                <li style={styles.unorderedListItem}>• New and Upcoming</li>
                <li style={styles.unorderedListItem}>
                  • Multi-disciplinary Education and Research-Intensive
                </li>
                <li style={styles.unorderedListItem}>• Teaching-Intensive</li>
                <li style={styles.unorderedListItem}>• Research-Intensive</li>
                <li style={styles.unorderedListItem}>
                  • Community Engagement & Service
                </li>
                <li style={styles.unorderedListItem}>
                  • Rural & Remote location
                </li>
              </ul>

              <p style={styles.categorySubTitle}>
                Specialized categories (appropriate discipline may be chosen) --
              </p>
              <ul style={styles.unorderedList}>
                <li style={styles.unorderedListItem}>• Health Sciences</li>
                <li style={styles.unorderedListItem}>• Legal Education</li>
                <li style={styles.unorderedListItem}>• Teacher education</li>
              </ul>
            </div>
          </li>
        </ol>

        {/* Closing */}
        <p style={styles.paragraph}>
          Those institutions participating in the survey and filling the
          complete details shall be in the active list of NAAC for future
          interactions.
        </p>
        <p style={styles.paragraph}>
          In case of any query, you may please write to us at{" "}
          <a href="mailto:reforms@naac.org.in" style={styles.emailLink}>
            reforms@naac.org.in
          </a>
        </p>
        <p style={styles.paragraph}>
          HEIs are requested to send an email to the above id. It may be
          followed up with a phone call +919945827707, if strictly required.
        </p>
        <p style={styles.redText}>
          It is requested to submit the survey on or before 15<sup>th</sup>{" "}
          October 2025.
        </p>
      </div>
    </div>
  );
};

// Styles object
const styles = {
  container: {
    fontFamily: '"Times New Roman", Times, serif',
    fontSize: "12pt",
    lineHeight: 1.5,
    padding: "20px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
  },
  borderContainer: {
    border: "2px solid #000",
    padding: "40px",
    maxWidth: "8.5in",
    backgroundColor: "#fff",
  },
  mainTitle: {
    textAlign: "center",
    fontSize: "16pt",
    fontWeight: "bold",
    marginBottom: "20px",
    textTransform: "uppercase",
  },
  greeting: {
    marginBottom: "15px",
    textAlign: "left",
  },
  boldItalic: {
    fontWeight: "bold",
    fontStyle: "italic",
  },
  paragraph: {
    marginBottom: "12px",
    textAlign: "justify",
  },
  orderedList: {
    paddingLeft: "40px",
    marginBottom: "15px",
  },
  listItem: {
    marginBottom: "12px",
    textAlign: "justify",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    margin: "15px 0",
    fontSize: "11pt",
  },
  tableHeader: {
    border: "1px solid #000",
    padding: "8px",
    textAlign: "center",
    fontWeight: "bold",
    backgroundColor: "#f0f0f0",
  },
  tableCell: {
    border: "1px solid #000",
    padding: "8px",
    textAlign: "center",
  },
  subHeading: {
    color: "blue",
    fontWeight: "bold",
    marginTop: "15px",
    marginBottom: "10px",
  },
  italicText: {
    fontStyle: "italic",
    margin: "10px 0",
    textAlign: "justify",
  },
  innerOrderedList: {
    listStyleType: "decimal",
    paddingLeft: "30px",
  },
  innerListItem: {
    marginBottom: "12px",
    textAlign: "justify",
  },
  boldText: {
    fontWeight: "bold",
  },
  categorySection: {
    marginLeft: "20px",
  },
  categoryTitle: {
    fontWeight: "bold",
    color: "green",
    marginBottom: "5px",
    marginTop: "10px",
  },
  categorySubTitle: {
    color: "green",
    marginBottom: "5px",
    marginTop: "10px",
  },
  unorderedList: {
    listStyleType: "none",
    paddingLeft: "20px",
    marginBottom: "15px",
  },
  unorderedListItem: {
    marginBottom: "5px",
  },
  emailLink: {
    color: "blue",
    textDecoration: "underline",
    marginLeft: "5px",
  },
  redText: {
    color: "#ff0000",
    fontWeight: "bold",
    marginBottom: "5px",
    marginTop: "10px",
  },
  blueText: {
    color: "blue",
  },
};

export default NaacSurveyInstructions;
