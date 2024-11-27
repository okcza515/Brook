# **Routing Configuration**

## **Default Path (`/`)**
The default route depends on the user's role. Upon accessing `/`, the following elements will be rendered:
- **Admin**: `<AdminHomepage />`
- **Doctor**: `<DoctorHomepage />`
- **Technician**: `<TechnicianHomepage />` _(if applicable, otherwise redirect to their relevant tasks)_

---

## **Protected Routes**

### **Admin-Only Routes**
Admins have full CRUD (Create, Read, Update, Delete) permissions for managing doctors, technicians, patients, and their associated data.

1. **Doctors**
   - List of Doctors: `/doctors` → `<DoctorsTable />`
   - Doctor Details: `/doctors/:doctorId` → `<DoctorDetails />`

2. **Technicians**
   - List of Technicians: `/technicians` → `<TechniciansTable />`
   - Technician Details: `/technicians/:technicianId` → `<TechnicianDetails />`

3. **Other Admin-Specific Features**
   - Admin Dashboard: `/dashboard` → `<AdminDashboard />` _(e.g., for seeing summary stats of the hospital, resource usage, etc.)_
   - Manage Roles: `/roles` → `<ManageRoles />` _(to assign and modify user roles across the application)_

---

### **Admin & Doctor Shared Routes**
Admins and doctors share access to patient-related data but with **different permissions**:
- **Admin**: Full CRUD (Create, Read, Update, Delete)
- **Doctor**: View-Only

1. **Patients**
   - List of Patients: `/patients` → `<PatientsTable />`
   - Patient Details: `/patients/:patientId` → `<PatientDetails />`

2. **Patient Cases**
   - List of Cases for a Patient: `/patients/:patientId/cases` → `<PatientCasesTable />`
   - Details for a Case (Projects Overview): `/patients/:patientId/cases/:caseId` → `<CasesDetails />`

3. **Projects**
   - Project Details (Overview & Tasks): `/patients/:patientId/cases/:caseId/project/:projectId` → `<ProjectDetails />`
   - Task Details: `/patients/:patientId/cases/:caseId/project/:projectId/task/:taskId` → `<TaskDetails />`

---

### **Technician Routes**
Technicians manage **cases, projects, and tasks** related to patient care or hospital workflows.

1. **Technician Dashboard**
   - Technician Home: `/technician/dashboard` → `<TechnicianDashboard />` _(overview of all assigned cases, projects, and tasks)_

2. **Cases**
   - View All Cases: `/cases` → `<TechnicianCasesTable />`
   - Case Details: `/cases/:caseId` → `<TechnicianCaseDetails />` _(includes linked projects and tasks)_

3. **Projects**
   - View Projects for a Case: `/cases/:caseId/projects` → `<ProjectsTable />`
   - Project Details: `/cases/:caseId/projects/:projectId` → `<TechnicianProjectDetails />`

4. **Tasks**
   - View All Tasks for a Project: `/cases/:caseId/projects/:projectId/tasks` → `<TasksTable />`
   - Task Details: `/cases/:caseId/projects/:projectId/tasks/:taskId` → `<TaskDetails />`

5. **Technician-Specific Actions**
   - Create/Edit/Delete Case: `/cases/create` or `/cases/:caseId/edit`
   - Create/Edit/Delete Project: `/cases/:caseId/projects/create` or `/cases/:caseId/projects/:projectId/edit`
   - Create/Edit/Delete Task: `/cases/:caseId/projects/:projectId/tasks/create` or `/cases/:caseId/projects/:projectId/tasks/:taskId/edit`

---

## **Missing Routes**

1. **Shared Dashboards**
   - General Overview: `/dashboard` → `<Dashboard />` _(role-specific views depending on admin, doctor, or technician)_

2. **Authentication**
   - Login Page: `/login` → `<LoginPage />`
   - Logout/Session Management: `/logout` → `<Logout />`
   - Password Reset: `/reset-password` → `<ResetPassword />`

3. **Settings (Shared by All Users)**
   - Profile Management: `/profile` → `<Profile />`
   - Notification Preferences: `/settings/notifications` → `<NotificationSettings />`

4. **Error Handling**
   - Not Found Page: `/*` → `<NotFound />` _(to handle invalid routes)_
   - Unauthorized Access: `/unauthorized` → `<Unauthorized />`

5. **Analytics (Admin-Specific)**
   - View Reports: `/analytics/reports` → `<ReportsPage />`
   - Performance Metrics: `/analytics/performance` → `<PerformanceMetrics />`

---

## **Permissions Overview**

| **Role**      | **Route Access**                                                                                                                                 |
|---------------|--------------------------------------------------------------------------------------------------------------------------------------------------|
| **Admin**     | All routes, full CRUD for doctors, technicians, patients, cases, projects, tasks, and role management.                                           |
| **Doctor**    | View-only access to `/patients`, `/patients/:patientId`, `/patients/:patientId/cases`, `/patients/:patientId/cases/:caseId`, and task/project details. |
| **Technician**| Full CRUD for cases, projects, tasks. No access to managing doctors, technicians, or patient details unrelated to assigned tasks/projects.       |

---

## **Notes**
- Ensure role-based navigation dynamically renders the homepage and menu items based on the user’s role.
- Additional features or workflows specific to technicians, such as managing emergency tasks or follow-ups, can be added as needed.
