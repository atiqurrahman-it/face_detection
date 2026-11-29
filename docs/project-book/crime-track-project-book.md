<!--
  Crime Track — Project Book (initial draft)
  Format follows the reference report "Design and Development of Civic Engagement System".
  Fill in every [PLACEHOLDER] before submission. Screenshots: ./images/, diagrams: ./diagrams/
-->

<div align="center">

# Design and Development of Crime Track: A Criminal Records Management System with Face Recognition

<br>

`[National University logo]`

<br>

**A project report submitted to the National University in partial fulfilment of the requirement for the degree of B.Sc. (Hon's) in Computer Science and Engineering.**

<br>

`[Institute logo]`

<br>

**Submitted By**

[STUDENT NAME]<br>
Registration Number of student: [REGISTRATION NO.]<br>
Session: [SESSION]<br>
Department of Computer Science and Engineering<br>
[INSTITUTE NAME]<br>
National University, Bangladesh

<br>

**[MONTH YEAR]**

</div>

---

<div align="center">

## DECLARATION

</div>

We hereby declare that we have completed the work of this project under the supervision of [SUPERVISOR NAME], [DESIGNATION], Department of Computer Science and Engineering (CSE), [INSTITUTE NAME], affiliated with the National University of Bangladesh. We also declare that neither this project nor any part of this has been submitted elsewhere for the award of any degree.

<br><br>

Signature of Student

<br>

Registration No.: [REGISTRATION NO.]<br>
Session: [SESSION]<br>
Department of CSE<br>
[INSTITUTE NAME]

---

<div align="center">

## APPROVAL

</div>

Design and Development of "Crime Track: A Criminal Records Management System with Face Recognition" submitted by [STUDENT NAME], Registration No: [REGISTRATION NO.] to the Department of Computer Science and Engineering, [INSTITUTE NAME], Dhaka, Bangladesh has been accepted as satisfactory for the partial fulfillment of the requirements for the Degree of Bachelor of Science in Computer Science and Engineering under National University and approved as to its style and contents.

<br><br>

| Signature of Internal Examiner | Signature of External Examiner |
|---|---|
| <br><br>[SUPERVISOR NAME]<br>(Supervisor)<br>[DESIGNATION]<br>Department of CSE<br>[INSTITUTE NAME] | <br><br>1.<br><br><br>2. |

---

<div align="center">

## ACKNOWLEDGMENTS

</div>

This is my humble attempt to present gratitude in preparing this report. I have drawn upon my own experience as a student of computer science. This project would not have been possible without the dedication and contributions of several individuals. First and foremost, I would like to express my gratitude to Allah for always helping me. Then I would like to thank [SUPERVISOR NAME], [DESIGNATION], Department of Computer Science and Engineering (CSE), for agreeing to supervise me during the project. Their guidance helped me at every step and encouraged me to work with full effort. I am also thankful to my family and friends for their continuous support.

---

<div align="center">

## ABSTRACT

</div>

Crime Track is a web-based criminal records management system for police stations, combined with face recognition and facial emotion detection. Today, many police stations keep criminal records in paper registers or in isolated spreadsheets, which makes it slow to check whether a person has a past record and almost impossible to identify someone from a photograph alone. Crime Track gives every station a secure, role-based digital register where officers record a criminal's personal details, case details and status, together with front, left-profile and right-profile photographs. When a photo is saved, the system computes a 128-dimensional face embedding, so that an officer can later upload a new photo of a suspect and receive a ranked list of matching records with a confidence score. A super admin manages stations and station admins across Bangladesh's eight divisions and sees national statistics, while station admins and officers work only with their own station's data. The system also provides real-time facial emotion detection (seven emotions) from a webcam stream or an uploaded image using a convolutional neural network. The backend is built with Python, FastAPI and SQLAlchemy, and the frontend with React and Tailwind CSS. The result is a faster, more accountable and more searchable way for police stations to manage and identify criminals.

---

## Table of Contents

**Chapter 1 Introduction**
- 1.1 Introduction
- 1.2 Motivation
- 1.3 Purpose of the Project
- 1.4 Scope of the Project
- 1.5 Objective and Success Criteria of the Project
- 1.6 Organization of the Project
- 1.7 Summary

**Chapter 2 Background Study**
- 2.1 Introduction
- 2.2 System Requirement Analysis
  - 2.2.1 Visual Studio Code
  - 2.2.2 Postman and Swagger UI
  - 2.2.3 Python
  - 2.2.4 SQLite
  - 2.2.5 FastAPI
  - 2.2.6 OpenCV, TensorFlow and Keras
  - 2.2.7 face_recognition (dlib)
  - 2.2.8 React JS
- 2.3 Functional Description
  - 2.3.1 User (Super Admin, Station Admin, Officer)
  - 2.3.2 Station
  - 2.3.3 Criminal Record
  - 2.3.4 Criminal Photo and Face Embedding
  - 2.3.5 Face Search
  - 2.3.6 Emotion Detection
- 2.4 Summary

**Chapter 3 Existing System Analysis**
- 3.1 Introduction
- 3.2 Existing Systems
  - 3.2.1 CCTNS (Crime and Criminal Tracking Network & Systems)
  - 3.2.2 FBI Next Generation Identification (NGI)
- 3.3 Features and Functionalities of Existing Systems
- 3.4 How Does the Traditional System Work?
- 3.5 Advantages and Disadvantages of Existing Systems
- 3.6 Summary

**Chapter 4 Proposed System Design**
- 4.1 Introduction
- 4.2 How Does the Proposed System Work?
- 4.3 System Overview of Proposed System
- 4.4 System Description of Proposed System
- 4.5 Workflow Diagram
- 4.6 Use Case Diagram
- 4.7 Data Flow Diagram (Level 0, Level 1)
- 4.8 Entity Relationship Diagram (E-R)
- 4.9 Required Tools
- 4.10 Features of the Proposed System
- 4.11 Summary

**Chapter 5 System Development**
- 5.1 Introduction
- 5.2 Platform Overview (Frontend, Backend, Database, Face Recognition Pipeline)
- 5.3 System Overview (UI Design, Comparison)
- 5.4 Summary

**Chapter 6 System Testing**
- 6.1 Introduction
- 6.2 Principles of Testing
- 6.3 Unit and Integration Testing
- 6.4 Summary

**Chapter 7 Conclusion and Future Work**
- 7.1 Conclusion
- 7.2 Future Work

**References**

> Page numbers will be added when the report is exported to Word/PDF.

---

## List of Figures

| Figure | Title |
|---|---|
| Figure 4.1 | Workflow Diagram |
| Figure 4.2 | Use Case Diagram |
| Figure 4.3 | Level 0 DFD |
| Figure 4.4 | Level 1 DFD |
| Figure 4.5 | E-R Diagram of Crime Track |
| Figure 5.1 | Home Page |
| Figure 5.2 | Login Page |
| Figure 5.3 | Super Admin Dashboard |
| Figure 5.4 | Create Station Page |
| Figure 5.5 | Station Detail Page |
| Figure 5.6 | Criminal Search (Search by Photo and Filters) |
| Figure 5.7 | Add Criminal Form |
| Figure 5.8 | Emotion Detection (Fun Game) |
| Figure 5.9 | Station Dashboard for a Station Admin |
| Figure 5.10 | Station Dashboard for an Officer |
| Figure 5.11 | Station User Management |
| Figure 5.12 | Station Dashboard and User Management on a Phone |

## List of Tables

| Table | Title |
|---|---|
| Table 2.1 | User Roles and Permissions |
| Table 4.1 | Required Tools |
| Table 5.1 | REST API Endpoints |
| Table 5.2 | Comparison between Existing and Proposed System |
| Table 6.1 | Automated Test Summary |

---

# Chapter 1: Introduction

## 1.1 Introduction

Crime Track is an online platform that helps police stations record, manage and identify criminals. Each station keeps a digital register of criminal records, which includes personal information (name, alias, parents' names, date of birth, NID or birth certificate number, blood group, address, identifying marks), case information (FIR case number, penal code sections, crime type and description, incident and arrest dates, arresting officer) and the current status of the person (Wanted, Arrested, Under trial, Convicted, Released or Absconding). Every record can carry three photographs taken from the front, the left profile and the right profile.

What makes Crime Track different from a simple digital register is face recognition. When a photograph is saved, the system turns the face into a numerical "face embedding". An officer who has only a photo of a suspect, for example from CCTV or a mobile phone, can upload it and the system returns the closest matching records with a confidence score. The platform also includes real-time facial emotion detection from a webcam or an uploaded image, which demonstrates the computer-vision engine behind the system.

Access is role-based. A single super admin manages police stations across Bangladesh's eight divisions and sees national statistics. Station admins manage their own station's officers and criminal records, and officers search and view records of their station. Built as a responsive web application with FastAPI and React, Crime Track can be used from desktops, tablets and phones.

## 1.2 Motivation

Crime investigation depends on quickly answering two questions: "Does this person have a past record?" and "Who is the person in this photo?" In many police stations these answers still depend on paper registers, memory and phone calls to other stations. Records are hard to search, easy to lose, and almost never linked to photographs in a way that can be searched. When a suspect gives a false name, a name-based search fails completely.

At the same time, face recognition has become accurate and affordable enough to run on an ordinary computer. Our motivation is to bring these two together: a simple, secure digital register for each station, and a face-search tool that lets an officer identify a person from a photo in seconds. By keeping every station's data separate and giving the headquarters a national overview, the system supports both daily station work and higher-level decision making.

## 1.3 Purpose of the Project

The purpose of Crime Track is to create a secure digital platform where police stations can store criminal records with photographs, search them by details or by face, and monitor crime trends. The system aims to:

- replace paper-based criminal registers with a searchable, structured database;
- allow identification of a suspect from a photograph through face matching;
- give each role exactly the access it needs, so that station data stays private to that station;
- provide dashboards that summarize records by status, crime type, division and month.

## 1.4 Scope of the Project

The scope of this project includes:

- **Authentication and authorization:** username and password login, JSON Web Token (JWT) sessions and three roles (super admin, station admin, officer).
- **Station management:** creating police stations with division, district, thana and a unique station code, and creating the first station admin for each station.
- **User management:** station admins add officers to their station and activate or deactivate them.
- **Criminal record management:** adding, viewing, editing and deleting records, with up to three photos per record and an automatically generated criminal code (for example `CR-000001`).
- **Search:** filtering records by name or NID, station, status and crime type, and searching by face photo.
- **Dashboards:** national statistics for the super admin and station statistics for station users.
- **Emotion detection:** real-time detection of seven facial emotions from a webcam or an image.

The platform is a responsive web application, so it can be used on any modern browser and device. It is initially designed for police stations in Bangladesh, but the station and division model can be extended to other regions.

## 1.5 Objective and Success Criteria of the Project

- The main objective is to provide a convenient interface for police stations to record criminals and their case information digitally.
- An officer must be able to find a criminal record by name, NID, status or crime type within seconds.
- An officer must be able to upload a suspect's photo and receive matching records ranked by confidence.
- Each station's data must be visible only to that station's users, while the super admin sees all stations.
- The system must work on desktops, tablets and phones.

## 1.6 Organization of the Project

The 1st chapter "Introduction" contains information about the project motivation, purpose, scope and objectives. The 2nd chapter "Background Study" describes the tools and technologies used and the functional description of the main objects of the system. The 3rd chapter "Existing System Analysis" reviews existing criminal record and identification systems and the traditional manual process. The 4th chapter "Proposed System Design" presents the workflow diagram, use case diagram, data flow diagrams, E-R diagram, required tools and features. The 5th chapter "System Development" explains the frontend, backend, database and face recognition pipeline, the UI design, and a comparison with the existing system. The 6th chapter "System Testing" explains the testing principles and the automated tests. The 7th chapter "Conclusion and Future Work" summarizes the outcomes and suggests future enhancements.

## 1.7 Summary

Our project is not a sub-part of any larger project. This design document provides the model and system design of the web app "Crime Track". It specifies the architecture, modules and components of the system. Our main focus is to give police stations a secure, searchable criminal register with face-based identification.

---

# Chapter 2: Background Study

## 2.1 Introduction

Crime Track is a web-based platform that digitizes how police stations record and identify criminals. It removes the need to search paper registers or call other stations, and lets an officer search by a photograph instead of a name. Station admins and officers work only with their own station's records, while the super admin oversees all stations. This chapter describes the tools used to build the system and the main objects of the system with their attributes and behaviors.

## 2.2 System Requirement Analysis

Python, FastAPI, SQLAlchemy and SQLite are used for the backend, and OpenCV, TensorFlow/Keras and face_recognition (dlib) for computer vision. React.js, Tailwind CSS, HTML, CSS and JavaScript are used for the frontend. Any code editor can be used to update the project; we used VS Code. Developers must be familiar with these frameworks and languages to understand and modify the system.

### 2.2.1 Visual Studio Code

Visual Studio Code is a free source-code editor made by Microsoft for Windows, Linux and macOS. Both the frontend and the backend were developed in VS Code [1]. It includes built-in support for debugging, syntax highlighting, intelligent code completion, snippets, code refactoring and Git. Its extension ecosystem supports Python, React and Tailwind CSS, which makes it well suited to a full-stack project like Crime Track.

### 2.2.2 Postman and Swagger UI

Postman is an API testing tool used to send HTTP requests and inspect responses while building REST APIs [2]. FastAPI also generates interactive API documentation automatically (Swagger UI at `/docs`), which we used to try every endpoint, including multipart photo uploads and JWT-protected routes.

### 2.2.3 Python

Python is the core backend language of Crime Track [3]. Its readability and its large ecosystem of libraries for web development (FastAPI, SQLAlchemy), security (bcrypt, PyJWT) and computer vision (OpenCV, TensorFlow, face_recognition) made it the natural choice for a system that combines a web API with machine learning.

### 2.2.4 SQLite

SQLite is a lightweight, file-based relational database engine [4]. Crime Track uses SQLite by default (`server/app.db`), so the whole system can run on one computer without a separate database server. Because all database access goes through SQLAlchemy, the database can be switched to PostgreSQL or MySQL by changing the `DATABASE_URL` environment variable.

### 2.2.5 FastAPI

FastAPI is a modern, high-performance Python web framework for building APIs [5]. It uses Python type hints and Pydantic models to validate request and response data automatically, supports WebSockets for real-time communication, and generates OpenAPI documentation. Crime Track uses FastAPI for all REST endpoints, the photo upload endpoints and the emotion-detection WebSocket, served by the Uvicorn ASGI server.

### 2.2.6 OpenCV, TensorFlow and Keras

OpenCV is an open-source computer vision library [6]. Crime Track uses its Haar cascade classifier to locate faces in webcam frames and images. TensorFlow and Keras [7] are used to load and run a convolutional neural network (`model.h5`) that classifies each detected face, resized to 48×48 grayscale pixels, into one of seven emotions: Angry, Disgust, Fear, Happy, Neutral, Sad and Surprise.

### 2.2.7 face_recognition (dlib)

The face_recognition library, built on dlib's deep metric learning model [8], converts a face into a 128-dimensional embedding. Two photos of the same person produce embeddings that are close together, so the Euclidean distance between embeddings measures how similar two faces are. Crime Track uses this library to compute an embedding for every criminal photo and for every search photo.

### 2.2.8 React JS

React JS is an open-source JavaScript library for building user interfaces with reusable components [9]. The Crime Track frontend is a React 18 single-page application that uses React Router for navigation, a shared component library (cards, data tables, modals, charts, pagination) and Tailwind CSS for a responsive layout with light and dark themes. The `react-webcam` package captures webcam frames for live emotion detection.

## 2.3 Functional Description

### 2.3.1 User

The User object represents a person who logs in to Crime Track. Every user has exactly one role.

**Table 2.1: User Roles and Permissions**

| Role | Who | Main permissions |
|---|---|---|
| Super Admin | One account for the headquarters | Create stations and station admins, add users of any role to any station, add/edit/delete any record, search all stations, view national dashboard |
| Station Admin | In charge of one station | Add and (de)activate officers of their station, add/edit/delete their station's records, search their station, view station dashboard |
| Officer (User) | Station staff | Search and view their station's records (by filters or photo), edit their station's records, view station dashboard |

#### 2.3.1.1 User Attributes

- **User ID:** A unique identifier for each user.
- **Name:** The full name of the user.
- **Username:** A unique login name.
- **Password Hash:** The password, stored only as a bcrypt hash.
- **Role:** super_admin, admin or user.
- **Station ID:** The station the user belongs to (empty for the super admin).
- **Is Active:** Whether the user is allowed to log in.

#### 2.3.1.2 User Behaviors

- **Login:** Signs in with username and password and receives a JWT valid for 12 hours.
- **View Profile:** Retrieves the logged-in user's details (`/auth/me`).
- **Update Profile:** The super admin can change their own name, username and password.
- **Create User:** A super admin or station admin adds a new user to a station.
- **Deactivate / Activate User:** A station admin or super admin blocks or restores a user's login.
- **Logout:** Removes the token from the browser.

### 2.3.2 Station

The Station object represents a police station (thana).

#### 2.3.2.1 Station Attributes

- **Station ID:** A unique identifier.
- **Name:** The station's name (for example "Adabor Thana").
- **Code:** A unique station code.
- **Division, District, Thana:** The station's location, chosen from Bangladesh's administrative divisions and districts.
- **Created At:** The date the station was registered.

#### 2.3.2.2 Station Behaviors

- **Create Station:** The super admin registers a new station together with its first station admin.
- **List Stations:** The super admin filters stations by division, district, thana, name or code, with pagination.
- **View Station Detail:** Shows the station's information, its criminal records and its users.
- **Station Statistics:** Counts records by status and crime type, monthly trend and recent records for the station dashboard.

### 2.3.3 Criminal Record

The Criminal object represents one person recorded by a station.

#### 2.3.3.1 Criminal Attributes

- **Criminal ID and Criminal Code:** A unique ID and a readable code generated automatically (`CR-000001`).
- **Personal details:** Full name, alias, father's and mother's name, date of birth, gender, NID or birth certificate number, blood group, phone, occupation, present and permanent address, height and identifying marks.
- **Case details:** FIR case number, penal code sections, crime type, crime description, incident date, arrest date and arresting officer.
- **Status:** Wanted, Arrested, Under trial, Convicted, Released or Absconding.
- **Repeat Offender:** Whether the person has offended before.
- **Station ID and Added By:** The station that owns the record and the user who created it.
- **Created At / Updated At:** Timestamps.

#### 2.3.3.2 Criminal Behaviors

- **Add Record:** Creates a record with up to three photos (front, left profile, right profile).
- **View Record:** Shows all details and photos.
- **Edit Record:** Updates details and replaces photos (any role, within its own station).
- **Delete Record:** Removes the record and its photo files (admins only).
- **Search Records:** Filters by name or NID, station, status and crime type with pagination.

### 2.3.4 Criminal Photo and Face Embedding

#### 2.3.4.1 Photo Attributes

- **Photo ID:** A unique identifier.
- **Criminal ID:** The record the photo belongs to.
- **Angle:** front, left_profile or right_profile.
- **Photo Path:** Where the file is stored under `uploads/`.
- **Face Embedding:** The 128-number face encoding, stored as JSON (empty if no face was found).

#### 2.3.4.2 Photo Behaviors

- **Validate Photo:** Accepts only JPEG, PNG or WebP files that are not empty.
- **Compute Embedding:** Detects the face and stores its embedding when the photo is saved.
- **Serve Photo:** Photos are served from the `/uploads` path for display.

### 2.3.5 Face Search

#### 2.3.5.1 Face Search Attributes

- **Query Photo:** The photo uploaded by the officer.
- **Distance:** The Euclidean distance between the query embedding and a stored embedding.
- **Threshold:** 0.6. Only photos closer than this are considered a match.
- **Confidence:** `(1 − distance) × 100`, shown as a percentage.

#### 2.3.5.2 Face Search Behaviors

- **Search by Photo:** Computes the query embedding and compares it with every stored embedding the user is allowed to see.
- **Rank Matches:** Keeps the best (smallest) distance per criminal and sorts results from best to worst.
- **Report No Face:** Returns a clear error if no face is detected in the uploaded photo.

### 2.3.6 Emotion Detection

#### 2.3.6.1 Emotion Detection Attributes

- **Frame:** A webcam frame or an uploaded image, sent as base64.
- **Face Box:** The x, y, width and height of each detected face.
- **Emotion:** The predicted label, one of seven emotions.
- **Predictions:** The probability of each emotion.

#### 2.3.6.2 Emotion Detection Behaviors

- **Stream Frames:** The browser sends frames over a WebSocket.
- **Detect Faces:** OpenCV's Haar cascade finds faces in each frame.
- **Classify Emotion:** The CNN predicts the emotion of each face, and the browser draws a box and the label over the face.

## 2.4 Summary

This chapter described the tools used to build Crime Track and its core objects: User, Station, Criminal Record, Criminal Photo, Face Search and Emotion Detection, with their attributes and behaviors. Together, these components form a role-based system in which stations record criminals with photographs, officers identify suspects by face, and the headquarters monitors crime across all stations.

---

# Chapter 3: Existing System Analysis

## 3.1 Introduction

System analysis focuses on understanding and defining the functional and non-functional requirements of Crime Track. The main objective of this phase is to identify who will use the system, how they will interact with it, what data must be entered, and what information must be produced. Before designing the system, we studied existing criminal record and identification systems and the traditional manual process used in many police stations.

## 3.2 Existing Systems

Several countries operate large criminal record and biometric identification systems. However, these systems are national in scale, expensive and closed, and they are not available to individual police stations in Bangladesh.

### 3.2.1 CCTNS (Crime and Criminal Tracking Network & Systems)

CCTNS is a nationwide project of the Government of India, run by the National Crime Records Bureau (NCRB) [10]. It connects police stations across the country so that First Information Reports (FIRs), investigation details and criminal records are entered digitally and shared between stations, districts and states. Citizens can use related services to file complaints and check the status of their cases online. CCTNS shows how much value a connected, digital crime database brings: duplicate data entry is reduced and records from one station can be found by another. However, its main focus is case and FIR management, and identification of a person from a photograph is not the core of the station-level workflow.

### 3.2.2 FBI Next Generation Identification (NGI)

The Next Generation Identification system of the United States Federal Bureau of Investigation [11] is one of the largest biometric databases in the world. It stores fingerprints, palm prints, iris images and criminal mug shots, and its Interstate Photo System allows authorized agencies to search mug shots by face. NGI demonstrates that face search can help investigators generate leads quickly. However, it is a very large, centralized system that requires specialized infrastructure and is not available to police stations in other countries.

## 3.3 Features and Functionalities of Existing Systems

Common features found in systems such as CCTNS and NGI include:

- **Digital Case Records:** FIRs, investigation details and criminal records are stored in a central database.
- **Inter-Station Sharing:** Records entered by one station can be searched by others.
- **Biometric Identification:** Fingerprints and, in some systems, facial photographs are used to identify a person.
- **Role-Based Access:** Only authorized officers can view or edit records.
- **Reports and Statistics:** Crime statistics are generated for higher authorities.

## 3.4 How Does the Traditional System Work?

In many police stations the process is still manual:

- **Paper Registers:** Criminal and case details are written in registers and files. Handwriting, missing fields and damaged pages make records inconsistent.
- **Name-Based Search Only:** Finding a past record means searching pages by name. If a suspect gives a false name or an alias, the record is not found.
- **Photos Kept Separately:** Photographs, if taken, are kept in files or on a computer without being linked to a searchable record.
- **Phone Calls Between Stations:** To check whether a person is known elsewhere, officers call other stations, which is slow and unreliable.
- **No Statistics:** It is hard to know how many people are wanted, which crimes are increasing, or how records change month by month.
- **Low Accountability:** It is not recorded who added or changed a record and when.

## 3.5 Advantages and Disadvantages of Existing Systems

### 3.5.1 Advantages of Existing Systems

- National systems like CCTNS provide digital, shareable case records.
- Biometric systems like NGI can identify a person even when the name is unknown.
- Paper registers need no equipment, electricity or training.
- Manual records are familiar to every officer.

### 3.5.2 Disadvantages of Existing Systems

- **Not Available Locally:** National systems of other countries cannot be used by police stations in Bangladesh.
- **High Cost and Complexity:** Large biometric systems need specialized hardware, infrastructure and staff.
- **No Face Search in Manual Systems:** Paper registers cannot identify a person from a photo.
- **Slow Search:** Searching registers by hand takes a long time.
- **No Real-Time Statistics:** Manual systems give no overview of wanted persons or crime trends.
- **Weak Data Protection:** Paper files can be lost, damaged or viewed by anyone with physical access.

## 3.6 Summary

In this chapter, we discussed the traditional manual process for keeping criminal records and reviewed two well-known digital systems, CCTNS and FBI NGI. The manual process is slow, cannot identify a person from a photograph and gives no statistics, while the large national systems are not available or affordable for individual stations. Crime Track aims to close this gap with a lightweight, role-based web platform that any station can run, with face search built in.

---

# Chapter 4: Proposed System Design

## 4.1 Introduction

In this chapter, we look at the design of Crime Track. First, we explain how the proposed system works and give an overview of its architecture. Then the workflow diagram, use case diagram, data flow diagrams (DFD) and entity-relationship (E-R) diagram are presented, followed by the required tools and the features of the system.

## 4.2 How Does the Proposed System Work?

When a user opens Crime Track in a web browser, the home page introduces the system and offers a sign-in button. After logging in with a username and password, the backend returns a JSON Web Token, and the user is taken to the dashboard for their role.

The **super admin** creates police stations, each with its first station admin, and sees a national dashboard with station and criminal counts per division and a six-month trend. The **station admin** adds criminal records with three photos; the backend validates the photos, stores them, and computes a face embedding for each. The station admin also manages the officers of the station. An **officer** searches records using filters (name or NID, status, crime type) or uploads a suspect's photo. For a photo search, the backend computes the photo's embedding, compares it with the embeddings of the records the officer is allowed to see, and returns matches with a confidence percentage.

All communication between the React frontend and the FastAPI backend happens through a REST API in JSON, with photos sent as multipart form data. The emotion-detection feature uses a WebSocket connection so that webcam frames can be analyzed in real time.

## 4.3 System Overview of Proposed System

Crime Track uses a client-server architecture. The frontend is a React single-page application styled with Tailwind CSS. The backend is a FastAPI application that exposes REST endpoints and a WebSocket. SQLAlchemy maps Python classes to database tables in SQLite. Photos are stored on disk under `uploads/` and served at `/uploads`. Two computer-vision engines run inside the backend: face_recognition (dlib) for face embeddings and matching, and OpenCV with a Keras CNN for emotion detection.

Security is enforced on the server: passwords are hashed with bcrypt, every protected request must carry a valid JWT, and every endpoint checks both the user's role and, for station users, that the requested data belongs to their own station.

## 4.4 System Description of Proposed System

### 4.4.1 Project Perspective

Crime Track is a standalone web application that can be deployed by a single station or by a headquarters for many stations. It is part of the broader e-governance and smart policing ecosystem: it digitizes station records, adds biometric search, and produces statistics for decision-makers. Because it runs in a browser and the interface is responsive, it can be used on desktop computers at the station and on phones in the field.

### 4.4.2 Project Functions

**Authentication and Roles**
- Users log in with a username and password and receive a JWT.
- Each request is checked for the user's role and station.

**Station and User Management**
- The super admin creates stations and their first admin.
- Station admins add officers and activate or deactivate them.

**Criminal Record Management**
- Station admins add, edit and delete records with up to three photos.
- A unique criminal code is generated automatically.

**Search**
- Search by name/NID, station, status and crime type.
- Search by face photo with ranked, confidence-scored results.

**Dashboards and Analytics**
- National dashboard: totals, division-wise counts, criminals by division, six-month trend.
- Station dashboard: case lifecycle by status, total and wanted records, repeat offenders, active officers, six-month trend, most common crimes and recently added records.

**Emotion Detection**
- Live webcam or uploaded image, with a box and emotion label drawn on each face.

## 4.5 Workflow Diagram

The workflow diagram shows the sequence of steps a user goes through in the system. After login, the flow branches by role: the super admin manages stations and views national statistics, the station admin adds records whose photos are converted into face embeddings, and the officer searches either by filters or by photo.

![Figure 4.1: Workflow Diagram](diagrams/workflow.png)

<div align="center"><b>Figure 4.1: Workflow Diagram</b></div>


## 4.6 Use Case Diagram

A Use Case Diagram is a UML diagram that shows the interaction between actors and the system. Crime Track has three actors: Super Admin, Station Admin and Officer (User). Some use cases, such as login and search, are shared by all actors, while others, such as creating a station, belong to the super admin only.

![Figure 4.2: Use Case Diagram](diagrams/use-case.png)

<div align="center"><b>Figure 4.2: Use Case Diagram</b></div>


## 4.7 Data Flow Diagram

A Data Flow Diagram (DFD) shows how data enters the system, how it is processed and where it is stored. It consists of external entities, processes, data stores and data flows.

### 4.7.1 Level 0 DFD

The Level 0 DFD (context diagram) shows the whole system as a single process with the three external entities and the main data they exchange with it.

![Figure 4.3: Level 0 DFD](diagrams/dfd-level-0.png)

<div align="center"><b>Figure 4.3: Level 0 DFD</b></div>


### 4.7.2 Level 1 DFD

The Level 1 DFD breaks the system into its six main processes: Authentication, Station Management, User Management, Criminal Record Management, Face Search and Dashboard Analytics, and shows the data store each one reads and writes.

![Figure 4.4: Level 1 DFD](diagrams/dfd-level-1.png)

<div align="center"><b>Figure 4.4: Level 1 DFD</b></div>


## 4.8 Entity Relationship Diagram (E-R)

An E-R diagram shows the entities of the system, their attributes and the relationships between them. Crime Track has four entities:

- A **Station** has many **Users**; a user belongs to at most one station (the super admin belongs to none).
- A **Station** records many **Criminals**; each criminal belongs to exactly one station.
- A **User** adds many **Criminals**; each criminal stores the user who added it.
- A **Criminal** has up to three **Criminal Photos** (front, left profile, right profile), each with its own face embedding.

![Figure 4.5: E-R Diagram of Crime Track](diagrams/er-diagram.png)

<div align="center"><b>Figure 4.5: E-R Diagram of Crime Track</b></div>


## 4.9 Required Tools

**Table 4.1: Required Tools**

| Hardware Tools | Software Tools | Programming Language / Framework |
|---|---|---|
| Computer with at least 4 GB RAM and a dual-core processor for the backend (face recognition and TensorFlow) | Visual Studio Code | Python 3.10 |
| Webcam (for live emotion detection) | Node.js and npm | FastAPI, Uvicorn |
| Camera or phone to take criminal photos | Python virtual environment (venv) | SQLAlchemy |
| Any modern device with a browser | Git and GitHub (version control) | HTML, CSS, JavaScript |
| Stable internet connection for remote access | Postman / Swagger UI | React.js, Tailwind CSS |
| Linux or Windows operating system | SQLite (or PostgreSQL / MySQL) | OpenCV, TensorFlow, Keras, face_recognition (dlib) |
| Hosting for the frontend (e.g. Vercel) | ngrok (to expose the local backend) | JSON, JWT |

## 4.10 Features of the Proposed System

- **Role-Based Access:** Super admin, station admin and officer each see only what their role allows; station data stays within the station.
- **Digital Criminal Register:** Complete personal, case and status details with an automatic criminal code.
- **Multi-Angle Photos:** Front, left-profile and right-profile photos for each record.
- **Face Search:** Identify a suspect from a photo, with ranked matches and confidence scores.
- **Smart Filters:** Search by name or NID, station, status and crime type with pagination.
- **Dashboards:** National and station dashboards with charts for status, division, crime type and monthly trend.
- **Emotion Detection:** Real-time recognition of seven facial emotions.
- **Security:** bcrypt password hashing, JWT authentication and server-side permission checks.
- **Responsive Design:** Works on desktops, tablets and phones, with light and dark themes.

## 4.11 Summary

This chapter presented the design of Crime Track: how it works, its architecture, its workflow, use cases, data flows and data model, the required tools and its main features. The design separates station data by role, adds face-based identification to a digital register, and provides statistics at both station and national level.

---

# Chapter 5: System Development

## 5.1 Introduction

During development, the design of Crime Track was translated into a working system. This chapter outlines the frontend and backend platforms, the database design, the face recognition and emotion detection pipelines, the user interface, and a comparison between the existing system and the proposed system.

## 5.2 Platform Overview

Crime Track consists of a React frontend that officers use in the browser and a FastAPI backend that handles business logic, security, database access, photo storage and computer vision. The two communicate through a REST API and a WebSocket.

### 5.2.1 Frontend Design

The frontend is built with ReactJS, Tailwind CSS, HTML and CSS. It communicates with the backend through REST API calls and shows data in reusable components such as cards, data tables, modals, charts and pagination. Client-side validation shows readable errors and marks required fields before a form is sent.

#### 5.2.1.1 HTML

HTML defines the structure of every page, including the login form, the criminal record form, search filters, tables and dashboards. Semantic elements such as headings, lists, forms and labels improve accessibility.

#### 5.2.1.2 CSS

CSS controls layout, typography and colors. A consistent color system is used throughout, for example the same colors for each criminal status in badges and in the dashboard's case lifecycle bar.

#### 5.2.1.3 Tailwind CSS

Tailwind CSS is a utility-first CSS framework [12]. It is used to build a responsive layout: the sidebar becomes a menu on phones, data tables turn into cards on small screens, and dashboards rearrange their columns for tablets and desktops. Tailwind's dark mode support provides a light and a dark theme.

#### 5.2.1.4 ReactJS

React's component-based structure keeps the interface maintainable. Pages are composed from shared components inside a common `AdminLayout`, which shows a navigation menu filtered by the user's role. React Router defines the routes, and a `ProtectedRoute` component sends users without the required role back to the right page.

#### 5.2.1.5 State Management and DOM Updates

React state hooks hold the data of each page, and React updates only the parts of the page that change. For example, after a user is deactivated, only that row's status badge and action change, without reloading the page. An `AuthContext` keeps the logged-in user and token, and a `ThemeContext` keeps the selected theme.

#### 5.2.1.6 API Integration

All requests go through a small API client (`api/client.js`) built on the Fetch API. It adds the JWT to the `Authorization` header, turns validation errors from the backend into readable messages for each form field, and sends the header needed to load images through an ngrok tunnel.

#### 5.2.1.7 Component Structure

- **Login Page:** Username and password form with validation.
- **Super Admin Dashboard:** Totals, division cards, criminals-by-division donut chart and six-month bar chart.
- **Create Station / Station Detail:** Station form with division and district selection, station list, and per-station records and users.
- **Criminal Search:** Search by photo plus filters, with view, edit and delete actions.
- **Add Criminal Form:** Station and case details, personal information and three photo uploads.
- **Station Dashboard:** Case lifecycle bar, key metrics, monthly trend, most common crimes and recent records.
- **User Management:** Station users table with add-user and activate/deactivate confirmation.
- **Fun Game:** Live webcam and image-upload emotion detection.

### 5.2.2 Backend Design

The backend is developed in Python with FastAPI, SQLAlchemy, bcrypt and PyJWT. It handles authentication, permission checks, data validation with Pydantic, photo storage, face embeddings and emotion detection.

#### 5.2.2.1 Python

Python implements the business logic: creating records, generating criminal codes, scoping data to stations, computing statistics and running the computer-vision models.

#### 5.2.2.2 FastAPI and Uvicorn

FastAPI defines the REST endpoints and the WebSocket, validates every request against Pydantic schemas, and returns clear error messages. Uvicorn serves the application. Dependencies such as `get_current_user` and `require_roles(...)` are attached to each endpoint so that authentication and role checks are applied consistently.

#### 5.2.2.3 SQLAlchemy

SQLAlchemy is the object-relational mapper (ORM) [13]. The `Station`, `User`, `Criminal` and `CriminalPhoto` classes map to database tables, and queries for search and statistics are written in Python. Tables are created automatically when the server starts.

#### 5.2.2.4 Security: bcrypt and JWT

Passwords are hashed with bcrypt [14] and never stored in plain text. After login, the server issues a JSON Web Token signed with HS256 [15] that expires after 12 hours. Every protected endpoint decodes the token, loads the user, rejects deactivated users, and checks the user's role. Station admins and officers can only read or change data of their own station; requests for other stations' data are rejected.

#### 5.2.2.5 CORS

FastAPI's CORS middleware allows the frontend's origin (or a comma-separated list of origins from `FRONTEND_ORIGIN`) to call the API from the browser, which is needed when the frontend and backend run on different hosts, for example a frontend on Vercel and a backend exposed through ngrok.

**Table 5.1: REST API Endpoints**

| Method | Endpoint | Allowed roles | Purpose |
|---|---|---|---|
| POST | `/auth/login` | Public | Log in and receive a JWT |
| GET / PATCH | `/auth/me` | Any logged-in user | View or update own profile |
| POST / GET | `/stations` | Super admin | Create a station with its admin / list stations with filters |
| GET | `/stations/{id}` | All (own station for admin/user) | Station details |
| POST / GET | `/stations/{id}/users` | Super admin, admin | Add a user / list users of a station |
| PATCH | `/users/{id}/deactivate`, `/users/{id}/activate` | Super admin, admin | Block or restore a user |
| POST | `/criminals` | Super admin, admin | Add a criminal record with photos |
| GET | `/criminals` | All (own station for admin/user) | Search records with filters and pagination |
| GET / PATCH / DELETE | `/criminals/{id}` | View and edit: all (own station for admin/user); delete: super admin, admin | View, edit or delete a record |
| POST | `/criminals/search-by-photo` | All (own station for admin/user) | Find records by face photo |
| GET | `/dashboard/stats` | Super admin | National statistics |
| GET | `/dashboard/station-stats` | Admin, user | Statistics for the user's station |
| WebSocket | `/` | Public | Real-time emotion detection |
| GET | `/health` | Public | Health check |

### 5.2.3 Database Design

The database is normalized so that each fact is stored once and tables are linked with foreign keys.

#### 5.2.3.1 Database Schema

- **stations:** id, name, code (unique), division, district, thana, created_at.
- **users:** id, name, username (unique), password_hash, role, station_id → stations, is_active, created_at. Only one super admin is allowed, enforced by a unique partial index.
- **criminals:** id, criminal_code (unique), personal details, case details, status, repeat_offender, station_id → stations, added_by → users, created_at, updated_at.
- **criminal_photos:** id, criminal_id → criminals, angle, photo_path, face_embedding (JSON), created_at.

#### 5.2.3.2 Data Flow

When a station admin adds a record, the request is validated by Pydantic, the record is inserted, and the criminal code is generated from its ID. Each photo is checked for type and size, saved under `uploads/<criminal_code>/`, and its face embedding is stored in `criminal_photos`. Search, statistics and photo matching read from these tables, always limited to the user's station unless the user is the super admin.

### 5.2.4 Face Recognition and Emotion Detection Pipeline

**Face search.** The face_recognition library detects the face in a photo and produces a 128-dimensional embedding. During a search, the query embedding is compared with each stored embedding using Euclidean distance. Distances above 0.6 are discarded. For each criminal, the best distance among their photos is kept, and the results are sorted from closest to farthest, with a confidence of `(1 − distance) × 100` percent. If no face is found in the query photo, the API returns a clear error instead of an empty result.

**Emotion detection.** The browser sends a base64-encoded frame over the WebSocket. The backend converts it to grayscale, finds faces with OpenCV's Haar cascade, resizes each face to 48×48 pixels, normalizes it and passes it to the Keras CNN. The response contains the box, the predicted emotion and the probability of each of the seven emotions, which the browser draws over the image.

## 5.3 System Overview

Crime Track integrates a React frontend and a FastAPI backend into a secure, responsive platform. Officers can work from a desktop at the station or from a phone, and every page adapts to the screen size. The following section shows the main screens of the system.

### 5.3.1 UI Design

The interface is built with ReactJS and Tailwind CSS. It uses a consistent layout with a sidebar, clear headings, status colors, readable form errors and confirmation dialogs before important actions such as deactivating a user or deleting a record. The same pages work in light and dark themes.

![Figure 5.1: Home Page](images/01-home.png)

<div align="center"><b>Figure 5.1: Home Page</b></div>

The home page introduces the system's main capabilities and leads users to sign in.

![Figure 5.2: Login Page](images/02-login.png)

<div align="center"><b>Figure 5.2: Login Page</b></div>

![Figure 5.3: Super Admin Dashboard](images/03-super-admin-dashboard.png)

<div align="center"><b>Figure 5.3: Super Admin Dashboard</b></div>

The super admin dashboard shows total stations and criminals, division-wise counts, criminals by division and the number of records added in the last six months.

![Figure 5.4: Create Station Page](images/04-create-station.png)

<div align="center"><b>Figure 5.4: Create Station Page</b></div>

![Figure 5.5: Station Detail Page](images/05-station-detail.png)

<div align="center"><b>Figure 5.5: Station Detail Page</b></div>

![Figure 5.6: Criminal Search](images/06-criminal-search.png)

<div align="center"><b>Figure 5.6: Criminal Search (Search by Photo and Filters)</b></div>

Officers can upload a photo to search by face, or combine filters for name/NID, status, crime type and location.

![Figure 5.7: Add Criminal Form](images/07-add-criminal.png)

<div align="center"><b>Figure 5.7: Add Criminal Form</b></div>

![Figure 5.8: Emotion Detection](images/08-emotion-detection.png)

<div align="center"><b>Figure 5.8: Emotion Detection (Fun Game)</b></div>

![Figure 5.9: Station Dashboard for a Station Admin](images/09-station-dashboard.png)

<div align="center"><b>Figure 5.9: Station Dashboard for a Station Admin</b></div>

The station dashboard shows where the station's cases stand in the lifecycle (Wanted → Arrested → Under trial → Convicted → Released, plus Absconding), key metrics, the monthly trend, the most common crimes and recently added records.

![Figure 5.10: Station Dashboard for an Officer](images/14-officer-dashboard.png)

<div align="center"><b>Figure 5.10: Station Dashboard for an Officer</b></div>

Figure 5.9 shows the dashboard of a station admin and Figure 5.10 shows the same page for an officer (user role) of the same station. Both see the same station statistics, but the officer's menu only has Dashboard, Criminal Search and Fun Game, and the "Add criminal" button is hidden, because officers can search and view records but cannot add them.

![Figure 5.11: Station User Management](images/11-user-management.png)

<div align="center"><b>Figure 5.11: Station User Management</b></div>

The station admin adds officers to the station and can deactivate or reactivate them. A new officer gets the user role and immediately sees the dashboard shown in Figure 5.10 after logging in.

<table><tr>
<td><img src="images/12-station-dashboard-mobile.png" alt="Station dashboard on a phone" width="300"></td>
<td><img src="images/13-user-management-mobile.png" alt="User management on a phone" width="300"></td>
</tr></table>

<div align="center"><b>Figure 5.12: Station Dashboard and User Management on a Phone</b></div>

### 5.3.2 Comparison between Existing System and Proposed System

The traditional system relies on paper registers, name-based search and phone calls between stations. Crime Track replaces this with a digital, role-based platform where records are structured, searchable by details and by face, protected by login and permissions, and summarized in dashboards.

**Table 5.2: Comparison between Existing System and Proposed System**

| Features | Existing System | Proposed System |
|---|---|---|
| Record keeping | Paper registers and files | Digital, structured records with automatic criminal code |
| Photos | Kept separately, not searchable | Three photos per record linked to the record |
| Identification | By name only | By details and by face photo with confidence score |
| Search speed | Manual page-by-page search | Instant search with filters and pagination |
| Access control | Anyone with access to the file | Role-based login; station data limited to the station |
| Accountability | Not recorded who changed what | Every record stores who added it and when it was updated |
| Statistics | Not available | National and station dashboards with charts |
| Inter-station overview | Phone calls | Super admin sees all stations in one place |
| Device support | Physical register at the station | Responsive web app on desktop, tablet and phone |
| Technologies | Pen and paper, spreadsheets | React.js, Tailwind CSS, Python, FastAPI, SQLAlchemy, OpenCV, TensorFlow, face_recognition |

## 5.4 Summary

This chapter presented the development of Crime Track: the React and Tailwind CSS frontend, the FastAPI backend with JWT and bcrypt security, the SQLAlchemy database design, the face recognition and emotion detection pipelines, and the user interface. Together they provide a secure, responsive and searchable criminal records platform.

---

# Chapter 6: System Testing

## 6.1 Introduction

Testing ensures that the system behaves as intended and meets user requirements. Crime Track was tested continuously during development with automated backend and frontend tests, and manually through the browser and the interactive API documentation. In this chapter we discuss the testing principles followed and the automated tests.

## 6.2 Principles of Testing

- **Defect Identification:** The main goal of testing is to find defects. Testing shows the presence of defects, not their absence.
- **Early Testing:** Tests were written together with the features (test-driven where possible), so problems were found before integration.
- **Risk-Based Testing:** The highest priority was given to authentication, role and station permission checks, and face search, because mistakes there would expose data or identify the wrong person.
- **User-Oriented Validation:** Beyond technical correctness, pages were checked for clear errors, required-field markers and usability on phones.
- **Continuous Testing:** The full test suites were run before every merge into the main branch.
- **Defect Prevention:** Every bug that was fixed received a test, so it cannot return unnoticed.

## 6.3 Unit and Integration Testing

Unit testing checks individual functions and components in isolation, while integration testing checks that the API endpoints, database and security work together. The backend tests use an isolated temporary SQLite database for each test, and the frontend tests mock the API.

The main objectives of testing in Crime Track are:

- to ensure that each component works correctly on its own;
- to verify that API endpoints return correct results and correct errors for valid and invalid input;
- to verify that each role can do exactly what it is allowed to do and nothing more;
- to provide a safety net for future changes.

### 6.3.1 Testing Tools and Frameworks

- **pytest:** Runs the backend unit and integration tests [16].
- **Starlette TestClient:** Sends real HTTP requests to the FastAPI app inside the tests.
- **Jest and React Testing Library:** Run the frontend component tests by rendering pages and interacting with them as a user would [17].
- **Swagger UI / Postman:** Used for manual API testing.
- **Headless Chrome:** Used to check page layouts at phone, tablet and desktop widths.

### 6.3.2 Tested Modules

**Table 6.1: Automated Test Summary**

| Area | Test file(s) | Number of tests | What is verified |
|---|---|---|---|
| Authentication | `test_auth.py`, `test_security.py` | 18 | Login, wrong password, deactivated user, password hashing, JWT creation and validation, production secret check, profile update |
| Stations | `test_stations.py` | 12 | Creating stations with admins, filters, station scoping |
| Users | `test_users.py` | 17 | Adding users, only super admin can create admins, activate/deactivate, no self-deactivation, station limits, duplicate username |
| Criminal records | `test_criminals.py`, `test_criminal_models.py`, `test_models.py` | 26 | Create, view, edit, delete, criminal code, photo validation, filters, station scoping |
| Face search | `test_face_search.py` | 4 | Matching by photo, empty result when nothing matches, no-face error, station scoping |
| Dashboards | `test_dashboard.py` | 6 | National and station statistics, permission checks |
| Seeding, storage, health | `test_seed.py`, `test_storage.py`, `test_health.py` | 13 | Super admin seeding, photo storage, health endpoint |
| **Backend total** | 12 files | **96** | All passing |
| **Frontend total** | 23 test suites | **110** | Pages, forms, validation, role-based navigation, dashboards, data tables, charts, all passing |

In addition, a production build of the frontend is compiled in CI mode, where any warning fails the build, before changes are merged.

### 6.3.3 Benefits of Testing

- **Early Bug Detection:** Problems were found and fixed while the code was still fresh.
- **Security Confidence:** Permission tests prove that one station cannot read another station's records.
- **Documentation:** Tests show how each endpoint and page is supposed to behave.
- **Safe Changes:** New features can be added without breaking existing ones, because the full suites run before every merge.

## 6.4 Summary

This chapter discussed the testing methodology of Crime Track. With 96 backend tests and 110 frontend tests, covering authentication, permissions, records, face search, dashboards and the user interface, the system achieved good reliability and maintainability.

---

# Chapter 7: Conclusion and Future Work

## 7.1 Conclusion

This project document introduced Crime Track, a criminal records management system with face recognition for police stations. The goal was to replace slow, paper-based registers with a secure digital platform where stations can record criminals with photographs, find records instantly, and identify suspects from a photo. The report covered the project from its motivation to its design, development and testing.

Crime Track provides role-based access for a super admin, station admins and officers; a detailed criminal register with three photos per record; search by details and by face with confidence scores; national and station dashboards; and real-time emotion detection. The system is built with React, Tailwind CSS, Python, FastAPI, SQLAlchemy, OpenCV, TensorFlow and face_recognition, and it is verified by an automated test suite. Challenges such as handling photos without a detectable face, keeping station data separate, and making the interface usable on phones were addressed during development. The result shows that a lightweight, affordable system can bring face-based identification and modern record keeping to individual police stations.

## 7.2 Future Work

Although the system meets its core requirements, several improvements can increase its impact:

1. **Mobile Application:** Android/iOS apps with React Native or Flutter so officers can capture photos and search in the field.
2. **CCTV and Video Search:** Detect and match faces directly from CCTV footage and video files.
3. **Faster Large-Scale Matching:** Use a vector index (for example FAISS or pgvector) so face search stays fast with millions of photos.
4. **Production Database:** Move from SQLite to PostgreSQL for concurrent use by many stations.
5. **Audit Log:** Record every view and change of a record with the user and time, for full accountability.
6. **Inter-Station Alerts:** Notify stations when a wanted person is matched or arrested elsewhere.
7. **Case and FIR Management:** Link multiple cases, court dates and documents to a criminal record.
8. **Two-Factor Authentication:** Add OTP or authenticator-app login for stronger security.
9. **Bangla and English Interface:** Bilingual support for wider adoption.
10. **Advanced Analytics and Maps:** Heatmaps of crime by area and time to support patrol planning.
11. **Liveness and Bias Checks:** Detect spoofed photos and evaluate face-matching accuracy across different groups to ensure fairness.

---

# References

[1] Microsoft, "Visual Studio Code," 2025. [Online]. Available: https://code.visualstudio.com/. [Accessed: 30-Nov-2026].

[2] Postman, "Postman API Platform," 2025. [Online]. Available: https://www.postman.com/. [Accessed: 30-Nov-2026].

[3] Python Software Foundation, "Python Programming Language," 2025. [Online]. Available: https://www.python.org/. [Accessed: 30-Nov-2026].

[4] SQLite Consortium, "SQLite," 2025. [Online]. Available: https://www.sqlite.org/. [Accessed: 30-Nov-2026].

[5] S. Ramírez, "FastAPI," 2025. [Online]. Available: https://fastapi.tiangolo.com/. [Accessed: 30-Nov-2026].

[6] OpenCV Team, "OpenCV: Open Source Computer Vision Library," 2025. [Online]. Available: https://opencv.org/. [Accessed: 30-Nov-2026].

[7] Google, "TensorFlow and Keras," 2025. [Online]. Available: https://www.tensorflow.org/. [Accessed: 30-Nov-2026].

[8] A. Geitgey, "face_recognition: The world's simplest facial recognition API for Python," GitHub, 2025. [Online]. Available: https://github.com/ageitgey/face_recognition. [Accessed: 30-Nov-2026].

[9] Meta Platforms, "React – A JavaScript Library for Building User Interfaces," 2025. [Online]. Available: https://react.dev/. [Accessed: 30-Nov-2026].

[10] National Crime Records Bureau, Government of India, "Crime and Criminal Tracking Network & Systems (CCTNS)." [Online]. Available: https://ncrb.gov.in/. [Accessed: 30-Nov-2026].

[11] Federal Bureau of Investigation, "Next Generation Identification (NGI)." [Online]. Available: https://le.fbi.gov/science-and-lab/biometrics-and-fingerprints/biometrics/next-generation-identification-ngi. [Accessed: 30-Nov-2026].

[12] Tailwind Labs, "Tailwind CSS," 2025. [Online]. Available: https://tailwindcss.com/. [Accessed: 30-Nov-2026].

[13] SQLAlchemy Authors, "SQLAlchemy – The Database Toolkit for Python," 2025. [Online]. Available: https://www.sqlalchemy.org/. [Accessed: 30-Nov-2026].

[14] N. Provos and D. Mazières, "A Future-Adaptable Password Scheme," in Proc. USENIX Annual Technical Conference, 1999.

[15] M. Jones, J. Bradley and N. Sakimura, "JSON Web Token (JWT)," RFC 7519, IETF, 2015. [Online]. Available: https://www.rfc-editor.org/rfc/rfc7519. [Accessed: 30-Nov-2026].

[16] pytest-dev, "pytest: helps you write better programs," 2025. [Online]. Available: https://docs.pytest.org/. [Accessed: 30-Nov-2026].

[17] Testing Library, "React Testing Library," 2025. [Online]. Available: https://testing-library.com/docs/react-testing-library/intro/. [Accessed: 30-Nov-2026].
