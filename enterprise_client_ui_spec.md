# 📘 Enterprise Client Management UI – Pixel-Perfect React + Tailwind Spec

## 1. Objective (Primary Goal)

Recreate the provided legacy enterprise banking UI screens **pixel-perfectly** using **React + Tailwind CSS**, ensuring:

- Enterprise-grade layout fidelity
- Form-heavy, data-dense UI accuracy
- Professional, conservative financial-system look & feel
- Modular, scalable component architecture
- Dummy/static data for MVP (backend swappable later)
- Easy setup and execution on **any developer machine**

This UI represents a **Client Master / Corporate Client Profile module** commonly found in **Core Banking / CRM / FinTech enterprise systems**.

---

## 2. Technology Stack (Strict)

### Mandatory
- React 18+
- Tailwind CSS (latest stable)
- Vite
- Plain React state (useState / useReducer)
- No UI libraries

### Optional (Later)
- React Hook Form
- Zod / Yup
- API integration

---

## 3. Design Philosophy

This is **NOT a modern SaaS UI**.

Enterprise internal banking system principles:
- Dense layouts
- Small fonts
- Neutral palette
- Strong borders and panels
- Mouse-first interaction

Avoid flashy UI elements.

---

## 4. Screen Breakdown

### 4.1 Client Master Header
Fields:
- Client ID (search)
- Application ID
- Client Name
- Base ID
- Client Type
- Segment Type
- Sub-Segment Type
- Client Classification

Two-column grid, uniform inputs.

---

### 4.2 Tabs
- Corporate Address
- Special Offers
- Director’s Details

Flat enterprise tabs, blue active state.

---

### 4.3 Corporate Address Tab
Address fields including:
Residential, Business, Office, Mailing, Country, Region, Ward, Phones, Email, Zip, Landmark.

Two-column structured form.

---

### 4.4 Special Offers Tab
Checkbox permissions:
- Can Send Greetings
- Associate Offers
- Special Offers
- Statement Online
- Mobile Alert

---

### 4.5 Director’s Details Tab
Table with:
- Client Name
- Relation
- Share %

Default: No records to display.

---

### 4.6 Action Panel
Buttons:
View, Add, Edit, Close, Save, Cancel

Vertical, right-aligned.

---

### 4.7 Behind the Scene Footer
Audit fields:
Status, Created By/On, Modified By/On, Open/Closed Dates, Supervised By/On.

Read-only.

---

## 5. Color System

Primary Blue: #1f4e79  
Secondary Blue: #2e75b6  
Light Grey: #f2f2f2  
Border Grey: #c9c9c9  
Text Dark: #1a1a1a  
Text Muted: #6b7280  
White: #ffffff  

Define in Tailwind config.

---

## 6. Typography

- Font: Inter / system
- Base size: 12–13px
- Labels bold
- Headers blue background

---

## 7. Component Architecture

```
src/
 ├── components/
 ├── pages/
 ├── data/
 ├── styles/
 └── App.tsx
```

Reusable, modular components only.

---

## 8. Dummy Data Strategy

Static arrays for dropdowns.
Local state only.
No APIs.

---

## 9. Run Instructions

```
npm install
npm run dev
```

No env variables.

---

## 10. Success Criteria

- Pixel-perfect UI
- Enterprise realism
- Clean, extensible code
- Runs anywhere

---

## 11. Final Instruction

Prioritize accuracy and realism over modern UI trends.
