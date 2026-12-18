# TSRBank 🏦  
A Java Servlet-Based Dynamic Banking Web Application

## 📌 Project Overview
**TSRBank** is a full-featured, banking web application developed with Java Servlets and integrated with MySQL database via JDBC, offering secure online banking capabilities. It supports detailed customer registration, role-based functionalities for employees (admins), and features for loan and insurance management—all backed by a MySQL database and deployed on Apache Tomcat 11 server.
Built to simulate real-world banking operations.

## 🧰 Technology Stack

| Layer        | Technologies Used                                                                 |
|--------------|-----------------------------------------------------------------------------------|
| Backend      | Java Servlets (`Java EE perspective`)  -- Dynamic Backend logic                   |
| Frontend     | HTML, CSS, JavaScript (`PrintWriter.println()` for dynamic rendering)             |
| Database     | MySQL (with `mysql-connector-j-9.3.0.jar`)                                        |
| JDBC         | Connection bridge between Servlets and database                                   |
| Server       | Apache Tomcat 11.0.4 (with `servlet-api.jar`)   --Local servlet deployment        |
| Runtime      | JDK 21  --compiles and runs the project--                                         |
| IDE          | Eclipse/IntelliJ (configured for dynamic web application deployment)              |
| Data Transfer| Session Variables (preferred over cookies for enhanced security)                  |

> ⚙️ Make sure the jar files required are added to the classpath and deployment assembly(`mysql-connector-j-9.3.0.jar` and `servlet-api.jar`).


## 🔐 User Roles & Access

### 🧑‍💼 Customers
- **Detailed Registration Form** : A comprehensive applicatio form collecting all required details for account creation.
- **Approval Flow** : Admins verify and approve registrations
- **Login Credentials** :
  - Account No + Default Password will be sent through email
  - Default Password must be changed in the first login session only 
- **First Login:** Account No + default password (sent via email).
- **Mandatory Password Change** during first login.
- **Secure Banking/Dashboard Features:**
  - Transfer money
  - Deposit/withdraw money (ATM/physical bank only)
  - Balance inquiry (secured by password)
  - Transaction history (with search feature; filter coming soon)
- **Loan Applications:** Personal, Mortgage, Student, Automobile.
- **Insurance Requests:** Life, Home, Vehicle.
- **View Profile Page:** Displays name, phone, email, branch, and account number.

### 🧑‍💻 Admins (Bank Employees)
 **Role-specific login with admin ID and password.
- View and process customer applications (approve/reject).
- Assist in transactions for physically challenged or illiterate customers.
- Approve loans and insurance requests after background checks.
- Search across customer profiles and transaction history.

>Future Feature 📤 Admin email notifications are being added for automated, timely communication.

---

🎯 Design Intent
- Empathetic Accessibility: Admins can transact on behalf of customers who need assistance
- Approval-Based Privileges: Major actions require admin review
- Session Management: Secure data transitions via session variables
- Email Communication: Required for registration and notifications
- SMS Integration: Feasibility is limited due to API cost, technical complexity, and mentorship availability
- Role-Specific Login Pages:
- Customers and Admins are having dedicated login portals ensuring clear UI and security for each role

----

🛠️ Local Setup Instructions
🧰 Prerequisites
- Java IDE (Eclipse, IntelliJ) with Java EE Perspective
- JDK 21
- Apache Tomcat 11.0.4
- MySQL Server
**Required JAR files:
  - mysql-connector-j-9.3.0.jar
  - servlet-api.jar

----

⚙️ Configuration Steps
1. Install MySQL & Create Database Schema
 - Tables for customers, admins, transactions, loans, and insurance
 - Configure credentials in dbconfig.properties
2 Add JARs to Project
 - Place the required JARs in classpath and deployment assembly
3. Run on Apache Tomcat
 - Deploy project to Tomcat 11.0.4
 - Access via http://localhost:8080/TSRBank

----

graphical control flow :

A[Customer Registration Form] --> B[Admin Dashboard]

B -->|Approve| C[Customer Account Activated]

B -->|Reject| D[Application Denied]

C --> E[Customer Login (Change Password)]

E --> F[Dashboard: Transactions, Loans, Insurance]

F --> G[Admin Reviews Requests]



// Developed by JAYADITHYA PRANEETH, MAYIF,& NIKHIL

// TSRBank — Educational Banking simulation Project

This is a personal, educational simulation created by the team MACHAVARAPU JAYADITHYA PRANEETH, SHAIK MAYIF, & KANDLAGUNTA NIKHIL for demonstration and concept validation only.

//This project is strictly private and not intended for public reuse

//This project is publicly visible only for showcasing the author's skills.

//Any modification, or use of any part of this project is explicitly prohibited without the author’s written consent.

