# Automated 57-Page Academic Course Dossier Generator (NBA & NAAC Compliant)

An enterprise-grade, low-code n8n workflow designed for engineering institutions (specifically configured with official data for **Poornima College of Engineering**, Department of Electrical Engineering, *Engineering Mathematics-I* `261FY1-03`, Faculty: **Ms. Anu Arora**).

---

## 🏗️ Architecture (n8n Cloud Standard Runtime)

```mermaid
flowchart LR
    A["Webhook GET: /dossier<br>(Faculty Interactive Portal)"] --> C["JavaScript Code Node<br>(V8 Sandbox OBE Engine)"]
    B["Webhook POST: /dossier<br>(Form / API Submission)"] --> C
    C --> D["Respond to Webhook<br>(Print-Ready 57-Page HTML)"]
```

1. **`Webhook - GET Portal`**: Listens on `GET /webhook/dossier`. When opened directly in any web browser, serves a responsive form pre-filled with all faculty data across the 16 OBE components.
2. **`Webhook - POST Dossier`**: Listens on `POST /webhook/dossier`. Receives faculty updates or API payloads.
3. **`OBE Engine & 57-Page Generator (Code Node)`**:
   - Zero external npm packages (runs natively within n8n V8 sandbox).
   - Fault-tolerant array & number parsers (handles strings, newlines, semicolons, JSON).
   - Mathematical calculations for CIE, ESE, Direct (80%), Indirect (20%), CO-PO and CO-PSO weighted attainment matrices.
   - Dynamic inline SVG vector charts (Targets vs. Achieved vs. Gap for COs, POs, PSOs).
   - Generates exactly 57 consecutive `.page` containers with `@page { size: A4 portrait; margin: 10mm 12mm 12mm 12mm; }` and `page-break-after: always;`.
4. **`Respond to Webhook`**: Returns the rendered HTML with `Content-Type: text/html; charset=utf-8`.

---

## 📋 16 Mandatory OBE Components & 57-Page Structure

| Page Range | Section Description & OBE Element | Mandatory Component | NBA / NAAC Ref |
|---|---|---|---|
| **Page 1** | Title Cover Page & Administrative Sign-off Blocks | Title Portfolio | Criterion 1.1 |
| **Page 2** | Master Dossier Directory & Compliance Index | Master Audit Index | Criterion 1.2 |
| **Page 3** | Institute Vision, Mission & Quality Policy | Institutional Framework | Criterion 1 |
| **Page 4** | Department Vision & Mission (Electrical Engineering) | Department Framework | Criterion 1 |
| **Page 5** | PEOs (1-3) & PSOs (1-3) Statements | Educational Objectives | Criterion 1 & 2 |
| **Page 6** | Program Outcomes (POs 1-12 Graduate Attributes) | Graduate Attributes | Criterion 2 |
| **Page 7** | Institute Mission vs. Institute Vision Mapping Matrix | Institutional Alignment | Criterion 1 |
| **Page 8** | Department Vision vs. Institute Mission Mapping Matrix | Institutional Alignment | Criterion 1 |
| **Page 9** | Department Mission vs. Department Vision Mapping Matrix | Institutional Alignment | Criterion 1 |
| **Page 10** | PEOs vs. Department Mission Mapping Matrix & Justifications | Objective Alignment | Criterion 1 |
| **Page 11** | PSOs vs. Department Mission Mapping Matrix & Justifications | Outcome Alignment | Criterion 1 |
| **Page 12** | PEO vs. PO Correlation Matrix with Justifications | Articulation Matrix | Criterion 1 |
| **Page 13** | PSO vs. PEO Correlation Matrix with Justifications | Articulation Matrix | Criterion 1 |
| **Page 14** | University Syllabus & Teaching Scheme (60 Hours) | **Component 1** | Criterion 2.1 |
| **Page 15** | Course Outcomes (CO1-CO4) & Revised Bloom's Taxonomy | **Components 1 & 5** | Criterion 2.2 |
| **Page 16** | CO-PO & CO-PSO Articulation Matrix & Target Thresholds | **Component 5** | Criterion 2.2 |
| **Page 17** | CO-PO Mapping Detailed Justification Matrix | **Component 5** | Criterion 2.2 |
| **Page 18** | CO-PSO Mapping Detailed Justification Matrix | **Component 5** | Criterion 2.2 |
| **Page 19** | Curricular Deployment: Prescribed Textbooks (R1-R6) & E-Resources | **Component 4** | Criterion 2.3 |
| **Page 20** | Blown-Up Syllabus (Part 1: Units 1 & 2 - 10x Expansion) | **Component 3** | Criterion 2.3 |
| **Page 21** | Blown-Up Syllabus (Part 2: Units 3, 4 & 5 - 10x Expansion) | **Component 3** | Criterion 2.3 |
| **Page 22** | ABC Analysis (Hard, Moderate, Easy) & Preparedness Plan | **Component 2** | Criterion 2.3 |
| **Page 23** | Bloom's Cognitive Level Weightage & Examination Blueprint | **Component 3** | Criterion 2.4 |
| **Pages 24-25** | Comprehensive Lecture (L1-45) & Tutorial (Tut 1-15) Schedules | Delivery Schedules | Criterion 2.3 |
| **Pages 26-27** | Zero Lecture Report, Demographics & Prerequisite Gap Analysis | **Component 6** | Criterion 2.3 |
| **Page 28** | Continuous Internal Evaluation (CIE) Scheme & Rubrics | Assessment Policy | Criterion 2.4 |
| **Pages 29-30** | Class Test 1 (CT-1) Question Paper, Scheme & Attainment | **Component 8** | Criterion 2.4 |
| **Pages 31-34** | Midterm-1 (MT-1) Paper, Marks, CO-GAP & Remedial Interventions | **Component 7** | Criterion 2.4 |
| **Pages 35-36** | Class Test 2 (CT-2) Paper, Evaluation & Attainment Sheet | **Component 8** | Criterion 2.4 |
| **Pages 37-38** | Assignment Tasks (1-4), Question Bank, Rubrics & Attainment | **Component 10** | Criterion 2.4 |
| **Pages 39-40** | Course Mini-Project Guidelines, Groups, Titles & Attainment | **Component 9** | Criterion 2.4 |
| **Pages 41-43** | Midterm-2 (MT-2) Paper, Attainment Record & CO-GAP Analysis | **Component 11** | Criterion 2.4 |
| **Pages 44-45** | Midterm-3 (MT-3) Remedial Examination & Final CIE Consolidation | **Component 12** | Criterion 2.4 |
| **Pages 46-47** | End-Semester Examination (ESE) Paper Analysis & External Attainment | **Component 13** | Criterion 2.4 |
| **Pages 48-50** | Consolidated Direct (80%) + Indirect CES (20%) Overall CO Attainment | Attainment Consolidation | Criterion 2.5 |
| **Page 51** | Dynamic Visual Analytics: CO Targets vs. Achieved vs. Gap (Inline SVG) | Visual Analytics | Criterion 2.5 |
| **Pages 52-53** | PO Attainment through COs Matrix & Dynamic SVG Chart | **Component 14** | Criterion 2.5 |
| **Page 54** | PSO Attainment Matrix & Dynamic SVG Chart | **Component 14** | Criterion 2.5 |
| **Page 55** | Curriculum Gap Identification & Bridging Activities Report | **Component 15** | Criterion 2.6 |
| **Page 56** | Faculty Continuous Quality Improvement (CQI) Comments & Action Plan | **Component 16** | Criterion 2.7 |
| **Page 57** | DAAC Verification Audit, Endorsements & Final Institutional Sign-Off | **Audit Sign-Off** | Criterion 2.8 |

---

## 🚀 How to Import into n8n

1. Open your **n8n instance** (n8n Cloud or self-hosted).
2. Go to **Workflows** -> click **Add Workflow**.
3. Click the **three dots (⋮)** in the top right -> select **Import from File** (or copy contents of [`course_dossier_n8n_workflow.json`](file:///Users/gautam_kumar/Desktop/Software_engg/output/course_dossier_n8n_workflow.json) and press `Ctrl+V` / `Cmd+V` onto the canvas).
4. Click **Save** and toggle the workflow to **Active**.
5. Copy the **Production Webhook URL** (e.g. `https://your-n8n.cloud/webhook/dossier`):
   - Open the URL in any browser: You will see the **Interactive Faculty Input Portal**.
   - Review or edit any input parameters.
   - Click **"🚀 Generate 57-Page Course Dossier (POST)"** or click **"🖨️ Save / Print 57-Page PDF"**!
