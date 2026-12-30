# TSRBank — Java Servlet-Based Banking Simulation

TSRBank is an academic banking simulation web application built using **HTML, CSS, Java Servlets, JDBC, and MySQL**. It simulates essential banking workflows through separate customer and administrator interfaces, including customer onboarding, account operations, transaction management, and loan and insurance application workflows.

The application was developed as a three-member academic team project.

> **Project type:** Academic team project  
> **Application:** Server-rendered Java web application  
> **Deployment:** Local Apache Tomcat server

---

## 1. Project Overview

TSRBank simulates the interaction between customers and bank employees through two role-specific interfaces.

The application follows an approval-based customer onboarding process. A prospective customer submits a registration application, which an administrator can review and accept or reject. Approved customers can then access their banking dashboard and use the available account services.

The project brings together several foundational backend development concepts:

- Java Servlet-based request handling.
- JDBC-based relational database interaction.
- Session-based user and workflow state management.
- Prepared statements for parameterised SQL queries.
- Customer and administrator role-specific workflows.
- Transaction recording and account-balance updates.
- Form-based application submission.

The application is intended for academic demonstration and learning. It is not a production banking system.

## 2. Core Features

### 2.1 Customer Onboarding

- Customer registration through a detailed application form.
- Temporary storage of submitted customer details before approval.
- Administrator review of pending applications.
- Application acceptance or rejection.
- Account creation and customer credential generation following approval.
- First-login password-change workflow.

### 2.2 Customer Banking Dashboard

After authentication, customers can access a dashboard containing their account information and available banking operations.

| Feature | Description |
|---|---|
| Account profile | View basic customer and account information. |
| Balance inquiry | Check the current account balance after credential verification. |
| Money transfer | Transfer funds to another registered account. |
| Transaction history | View recorded account transactions. |
| Password change | Access the customer password-change workflow. |
| Loan applications | Access the available loan application categories. |
| Insurance applications | Access the available insurance application categories. |

### 2.3 Fund Transfers

The money-transfer workflow includes:

1. Entering the recipient's account number and transfer amount.
2. Verifying the sender's credentials.
3. Checking whether the recipient account exists.
4. Checking the sender's available balance.
5. Updating the sender's and recipient's account balances.
6. Recording the transfer in the transaction history.

The implementation uses JDBC statements to interact with the customer and transaction-history tables.

### 2.4 Deposits and Withdrawals

The application includes deposit and withdrawal workflows for customer and administrator operations.

- Deposits increase the selected account balance.
- Withdrawals check the available balance before deducting the requested amount.
- Successful operations are recorded in the transaction history.
- Credential verification is performed before processing the operation.

### 2.5 Loan Applications

Customers can access different loan-related application workflows, including:

- Personal loans
- Mortgage loans
- Student loans
- Automobile loans

The repository also contains a fixed-deposit application workflow.

### 2.6 Insurance Applications

The application provides separate forms and workflows for:

- Life insurance
- Home insurance
- Vehicle insurance

These forms collect the information relevant to the selected application category.

### 2.7 Administrator Dashboard

The administrator interface provides access to bank-management operations, including:

- Reviewing and processing new customer applications.
- Viewing existing customer information.
- Initiating transfers on behalf of customers.
- Performing deposit and withdrawal operations.
- Viewing transaction history.
- Changing administrator credentials.

The application also includes administrator-assisted transaction workflows for customers who may need help accessing banking operations independently.

---

## 3. Technology Stack

| Layer | Technologies |
|---|---|
| Backend | Java, Jakarta Servlets |
| Database connectivity | JDBC |
| Database | MySQL |
| Frontend | HTML, CSS, JavaScript |
| Dynamic page rendering | Java `PrintWriter` |
| Application server | Apache Tomcat 11.0.4 |
| Java runtime | JDK 21 |
| JDBC driver | MySQL Connector/J 9.3.0 |
| Development environment | Eclipse / IntelliJ IDEA |

The backend handles HTTP requests through servlet endpoints, performs database operations using JDBC, and maintains application state through HTTP sessions.

Several pages are dynamically generated by the servlets using `PrintWriter`, while the web application also contains separate HTML, CSS, and JavaScript resources.

---

## 4. Application Architecture

TSRBank follows a servlet-centric architecture in which individual servlets handle specific application workflows.

```text
                         Client Browser
                               |
                               |
                     HTTP Requests / Responses
                               |
                               v
                    Apache Tomcat 11.0.4
                               |
                               v
                       Java Servlets
                               |
              +----------------+----------------+
              |                |                |
              v                v                v
        Authentication     Banking          Application
        and Sessions       Operations       Workflows
              |                |                |
              |                |                |
              +----------------+----------------+
                               |
                               v
                              JDBC
                               |
                               v
                         MySQL Database
```

### Main application responsibilities

| Component | Responsibility |
|---|---|
| Authentication servlets | Handle customer and administrator login and credential verification. |
| Registration servlets | Collect and process new customer applications. |
| Approval servlets | Process pending customer applications. |
| Banking servlets | Handle balance inquiry, transfers, deposits, and withdrawals. |
| Transaction-history servlets | Retrieve and display recorded transactions. |
| Loan application servlets | Handle the different loan application forms and submissions. |
| Insurance application servlets | Handle insurance application workflows. |
| Dashboard servlets | Generate role-specific dashboard pages and navigation. |

The application uses HTTP sessions to retain information such as the logged-in account, user category, and current workflow state across requests.

---

## 5. Database

The project uses **MySQL** as its relational database.

The database schema is included in:

`docs/tsrbank1.sql`

The schema contains tables supporting the application's major functional areas, including:

- Customer details and login credentials.
- Temporary customer registration details.
- Administrator details and login credentials.
- Transaction history.
- Personal, mortgage, student, and automobile loan applications.
- Fixed-deposit applications.
- Life, home, and vehicle insurance information.

The database stores account information, customer records, application details, and transaction records used by the servlet workflows.

**Important:** The committed SQL dump must be sanitised before public use. Do not import or redistribute its existing personal records or credentials. Use a clean schema-only copy with synthetic demonstration data.

---

## 6. Repository Structure

```text
TSR_Bank/
│
├── docs/
│   ├── Screenshots/
│   │   ├── Customer login & operations/
│   │   ├── admin operations/
│   │   └── new account/
│   │
│   └── tsrbank1.sql
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/
│       │       └── servlet/
│       │           └── bank/
│       │               ├── CustomerRegisterServlet.java
│       │               ├── CustomerLoginServlet.java
│       │               ├── CustomerHomeServlet.java
│       │               ├── AdminLoginServlet.java
│       │               ├── AdminHomeServlet.java
│       │               ├── TransferMoneyServlet.java
│       │               ├── CheckBalanceServlet.java
│       │               ├── DepositAndWithdrawServlet.java
│       │               ├── ApplicationApprovalServlet.java
│       │               ├── LoanApplicationSubmissionServlet.java
│       │               └── ...
│       │
│       └── webapp/
│           ├── WEB-INF/
│           │   └── web.xml
│           ├── HTML resources
│           ├── CSS stylesheets
│           ├── JavaScript files
│           └── image assets
│
└── README.md
```

The structure above highlights the principal application directories and representative servlet classes. The repository contains additional servlet classes for individual banking and application workflows.

---

## 7. Local Setup and Execution

### Prerequisites

Install the following software:

- JDK 21
- MySQL Server 8.0 or later
- Apache Tomcat 11.0.4
- Eclipse IDE with Enterprise Java / Web Development support, or a compatible Java IDE
- MySQL Connector/J 9.3.0

### Step 1 — Clone the repository

```bash
git clone https://github.com/jayadithyapraneeth/TSR_Bank.git
```

Open the cloned project in your Java IDE.

### Step 2 — Configure the MySQL database

1. Start the MySQL server.
2. Create a database named `tsrbank`.
3. Import a sanitised, schema-only version of the SQL file after removing the committed sample records.
4. Ensure that the database tables required by the application are available.

The original SQL dump is located at:

```text
docs/tsrbank1.sql
```

### Step 3 — Configure database connectivity

The current servlet implementation contains database connection details directly in the Java source.

Before running the application, replace these with your own local database configuration. Do not commit database usernames, passwords, or other secrets to the repository.

### Step 4 — Add the required libraries

Make the following JAR files available to the web application:

- `mysql-connector-j-9.3.0.jar`
- The Servlet API provided by the configured Tomcat 11 installation.

Avoid packaging a separate Servlet API implementation into the application when it is already supplied by the server.

### Step 5 — Configure Apache Tomcat

1. Configure Apache Tomcat 11.0.4 in your IDE.
2. Add the project as a web application to the server.
3. Verify the project deployment and library configuration.
4. Start the Tomcat server.

### Step 6 — Open the application

Once deployed, access:

```text
http://localhost:8080/TSRBank
```

The application is configured to use `mainloginpage` as its welcome resource through `web.xml`.

---

## 8. Screenshots

The repository includes screenshots organised into three functional groups.

### Customer Login and Banking Operations

Screenshots covering customer login and account-related workflows.

### Administrator Operations

Screenshots covering administrator dashboard operations and customer management.

### New Account Registration

Screenshots illustrating the customer registration and onboarding workflow.

Browse the [`docs/Screenshots`](docs/Screenshots/) directory to view the available application captures.

---

## 9. Learning Outcomes

Developing TSRBank provided practical experience with:

- Building server-side web applications using Java Servlets.
- Handling HTTP GET and POST requests.
- Connecting Java applications to MySQL using JDBC.
- Executing parameterised SQL queries using `PreparedStatement`.
- Managing user sessions across multiple servlet requests.
- Implementing role-specific customer and administrator workflows.
- Designing relational tables for banking operations.
- Processing account transfers and maintaining transaction records.
- Building form-driven workflows for loan and insurance applications.
- Deploying Java web applications on Apache Tomcat.

The project also provided practical exposure to the challenges of coordinating multiple application workflows around shared customer and account data.

---

## 10. Project Scope and Limitations

TSRBank is an educational banking simulation intended to demonstrate Java web development and database-driven application workflows.

It should not be treated as a production-ready financial application.

The current implementation has limitations that would need to be addressed before any real-world deployment, including:

- Database credentials are currently embedded in servlet source code.
- Passwords are not protected using a production-grade password-hashing implementation.
- Banking operations need stronger transaction-boundary handling and rollback guarantees.
- Authentication, session management, and authorisation require additional security hardening.
- Input validation and output encoding need further improvement.
- Sensitive customer information must be protected through appropriate data-handling practices.
- Production deployment would require HTTPS, secure configuration management, auditing, and additional testing.

These limitations are important considerations when interpreting the project: its purpose is to demonstrate foundational application development, not to provide real banking services.

---

## 11. Team and Contributions

**TSRBank was developed as a three-member academic team project.**

### Team Members

1. **Machavarapu Jayadithya Praneeth** - Backend
2. **Shaik Mayif** - Backend
3. **Kandlagunta Nikhil** - Frontend

The project was developed collaboratively as an academic team effort, bringing together the application concept, user-facing workflows, and implementation of the banking simulation.

---

## 12. Project Disclaimer

TSRBank is an educational banking simulation developed for academic demonstration and concept validation.

It is not affiliated with or operated by a real financial institution. It must not be used to process actual financial transactions or store real customer banking information.

The repository is publicly available for showcasing the project's development work. All rights to the project remain with its author and contributors. Reuse, modification, or redistribution of the project requires prior written permission.
