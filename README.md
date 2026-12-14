# Create a Simple Jenkins Pipeline for CI/CD

## Project Overview

This project demonstrates the implementation of a Continuous Integration and Continuous Deployment (CI/CD) pipeline using Jenkins and Docker.

A simple Node.js web application is hosted on an AWS EC2 Ubuntu instance. Jenkins automates the process of checking out the source code, testing the application, building a Docker image, and deploying the application as a Docker container.

The objective is to automate application deployment whenever code changes are pushed to the GitHub repository.

## Technologies Used

- **AWS EC2:** Cloud virtual machine used to host Jenkins and deploy the application.
- **Jenkins:** Automation server used to execute the CI/CD pipeline.
- **Docker:** Used to containerize and deploy the Node.js application.
- **Node.js:** Runtime environment for the application.
- **Git and GitHub:** Source code management and repository hosting.
- **Ubuntu:** Operating system running on the EC2 instance.

## Project Architecture

```text
Developer
    |
    | Pushes code changes
    v
GitHub Repository
    |
    | GitHub Webhook
    v
Jenkins on AWS EC2
    |
    v
Checkout Stage
    |
    v
Test Stage
    |
    v
Build Stage
    |
    v
Deploy Stage
    |
    v
Docker Container
    |
    v
Node.js Web Application
    |
    v
Browser (EC2 Public IP)
```

## Jenkins Pipeline Stages

The Jenkins pipeline is defined in the `Jenkinsfile`.

| Stage | Description |
|---|---|
| Checkout | Retrieves the latest source code from the GitHub repository. |
| Test | Runs the Node.js application tests using Docker. |
| Build | Builds a Docker image using the Dockerfile. |
| Deploy | Removes the previous application container and deploys the new container. |

## How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/Amruthap13/Elevate-labs-task2.git
cd Elevate-labs-task2
```

### 2. Run the Application Locally

```bash
npm start
```

Open:

```text
http://localhost:3000
```

### 3. Run Application Tests

```bash
npm test
```

### 4. Build the Docker Image

```bash
docker build -t nodejs-demo-app .
```

### 5. Run the Docker Container

```bash
docker run -d --name nodejs-demo-app -p 3000:3000 nodejs-demo-app
```

Open:

```text
http://localhost:3000
```

## Expected Outcome

The project successfully demonstrates an automated CI/CD workflow using Jenkins and Docker on AWS EC2.

The pipeline automates source code checkout, application testing, Docker image creation, and deployment of the Node.js application.

## Repository

GitHub Repository: https://github.com/Amruthap13/Elevate-labs-task2
