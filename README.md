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

## Project Screenshots

### 1. AWS EC2 Instance

Shows the AWS EC2 instance used to host Jenkins and the application.

[![AWS EC2 Instance](images/01-aws-ec2-instance.png)](images/01-aws-ec2-instance.png)

### 2. Jenkins Dashboard

Shows the Jenkins dashboard and the configured pipeline job.

[![Jenkins Dashboard](images/02-jenkins-dashboard.png)](images/02-jenkins-dashboard.png)

### 3. Jenkins Pipeline Stages

Shows the successful execution of the Checkout, Test, Build, and Deploy stages.

[![Jenkins Pipeline Stages](images/03-jenkins-pipeline-stages.png)](images/03-jenkins-pipeline-stages.png)

### 4. Jenkins Console Output

Shows the console output confirming successful pipeline execution.

[![Jenkins Console Output](images/04-jenkins-console-output.png)](images/04-jenkins-console-output.png)

### 5. Jenkinsfile in GitHub

Shows the pipeline definition stored in the GitHub repository.

[![GitHub Jenkinsfile](images/05-github-jenkinsfile.png)](images/05-github-jenkinsfile.png)

### 6. Docker Container Running

Shows the deployed Node.js application container running on the EC2 instance.

[![Docker Container Running](images/06-docker-container-running.png)](images/06-docker-container-running.png)

### 7. Deployed Web Application

Shows the Node.js application successfully accessible through the EC2 public IP address.

[![Deployed Web Application](images/07-deployed-web-application.png)](images/07-deployed-web-application.png)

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