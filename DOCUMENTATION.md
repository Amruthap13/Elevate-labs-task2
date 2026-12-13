# Project Documentation
## Create a Simple Jenkins Pipeline for CI/CD

## 1. Objective

The objective of this project is to implement a basic Continuous Integration and Continuous Deployment (CI/CD) pipeline using Jenkins and Docker.

The pipeline automates the application deployment process by retrieving source code from GitHub, testing the application, building a Docker image, and deploying the application as a Docker container on an AWS EC2 instance.

## 2. Tools and Technologies

| Technology | Purpose |
|---|---|
| AWS EC2 | Provides the cloud virtual machine for hosting Jenkins and the application. |
| Ubuntu | Operating system installed on the EC2 instance. |
| Jenkins | Automates the CI/CD pipeline. |
| Docker | Builds and runs the application container. |
| Node.js | Runtime environment used to execute the application. |
| Git | Version control system. |
| GitHub | Hosts the project source code. |
| Jenkinsfile | Defines the pipeline stages and execution steps. |

## 3. Project Implementation

### Step 1: AWS EC2 Instance Setup

An Ubuntu EC2 instance was created on Amazon Web Services.

The instance was used as the environment for installing Jenkins and Docker and deploying the Node.js application.

The required network access was configured to access Jenkins and the deployed application.

**Screenshot:**

[![AWS EC2 Instance](images/01-aws-ec2-instance.png)](images/01-aws-ec2-instance.png)

### Step 2: Jenkins Installation and Configuration

Jenkins was installed on the Ubuntu EC2 instance.

After installation, Jenkins was accessed through its web interface using the EC2 public IP address and port 8080.

A Jenkins pipeline job named `nodejs-cicd-pipeline` was created and configured to retrieve the source code from the GitHub repository.

The pipeline was configured to use the `main` branch and the `Jenkinsfile` stored in the repository.

**Screenshot:**

[![Jenkins Dashboard](images/02-jenkins-dashboard.png)](images/02-jenkins-dashboard.png)

### Step 3: GitHub Repository Setup

A GitHub repository was created to store the Node.js application source code and CI/CD configuration.

Repository:

https://github.com/Amruthap13/Elevate-labs-task2

The repository contains:

- `app.js` – Node.js application source code.
- `package.json` – Application metadata and scripts.
- `test/app.test.js` – Application test.
- `Dockerfile` – Instructions to build the Docker image.
- `Jenkinsfile` – Jenkins pipeline definition.
- `.dockerignore` – Files excluded from the Docker build context.

### Step 4: Docker Configuration

A Dockerfile was created to containerize the Node.js application.

The Dockerfile uses the Node.js Alpine image as its base image, sets `/app` as the working directory, copies the application files, exposes port 3000, and starts the application using the npm start command.

Docker allows the application to run in an isolated container environment.

### Step 5: Jenkins Pipeline Implementation

A declarative Jenkins pipeline was created in a file named `Jenkinsfile`.

The pipeline contains four main stages.

#### 5.1 Checkout Stage

The Checkout stage retrieves the latest source code from the configured GitHub repository using:

```groovy
checkout scm
```

#### 5.2 Test Stage

The Test stage executes the application tests using the Node.js Docker image.

The command used is:

```bash
docker run --rm \
-v "$WORKSPACE:/app" \
-w /app \
node:24-alpine npm test
```

This runs the tests inside a temporary Docker container using the Jenkins workspace.

#### 5.3 Build Stage

The Build stage creates a Docker image from the project's Dockerfile.

```bash
docker build -t nodejs-demo-app:${BUILD_NUMBER} .
```

The Jenkins build number is used as the image tag.

#### 5.4 Deploy Stage

The Deploy stage removes the previous application container, if one exists, and starts a new container using the newly built Docker image.

```bash
docker rm -f nodejs-demo-app || true

docker run -d \
--name nodejs-demo-app \
-p 80:3000 \
nodejs-demo-app:${BUILD_NUMBER}
```

The application container listens on port 3000, which is mapped to port 80 on the EC2 host.

**Screenshot:**

[![GitHub Jenkinsfile](images/05-github-jenkinsfile.png)](images/05-github-jenkinsfile.png)

### Step 6: Pipeline Execution

The Jenkins pipeline was executed successfully.

The pipeline performed the following operations:

1. Retrieved the project source code.
2. Executed the application tests.
3. Built the Docker image.
4. Deployed the application container.

All four stages completed successfully.

**Screenshot:**

[![Jenkins Pipeline Stages](images/03-jenkins-pipeline-stages.png)](images/03-jenkins-pipeline-stages.png)

**Console Output:**

[![Jenkins Console Output](images/04-jenkins-console-output.png)](images/04-jenkins-console-output.png)

### Step 7: Docker Deployment Verification

After deployment, the Docker container was checked on the EC2 instance.

The following command was used:

```bash
sudo docker ps
```

This command displays the running Docker containers and their port mappings.

The Node.js application container was verified as running.

**Screenshot:**

[![Docker Container Running](images/06-docker-container-running.png)](images/06-docker-container-running.png)

### Step 8: Application Verification

The deployed application was accessed through a web browser using the EC2 public IP address.

The application was successfully accessible through port 80.

**Screenshot:**

[![Deployed Web Application](images/07-deployed-web-application.png)](images/07-deployed-web-application.png)

## 4. CI/CD Workflow

The implemented workflow connects GitHub, Jenkins, and Docker.

When a code change is pushed to the GitHub repository, the configured GitHub webhook can notify Jenkins and trigger the pipeline.

Jenkins then executes the stages defined in the Jenkinsfile:

```text
GitHub Commit
     |
     v
Jenkins Trigger
     |
     v
Checkout
     |
     v
Test
     |
     v
Build Docker Image
     |
     v
Deploy Docker Container
     |
     v
Application Available
```

## 5. Final Result

The Jenkins CI/CD pipeline was implemented and executed successfully on an AWS EC2 Ubuntu instance.

The Node.js application was tested, packaged into a Docker image, and deployed as a running Docker container.

The deployed application was verified through a web browser using the EC2 public IP address.

## 6. Learning Outcomes

Through this project, the following concepts were understood and implemented:

- CI/CD pipeline fundamentals.
- Jenkins installation and configuration.
- Declarative Jenkins pipeline syntax.
- Jenkinsfile implementation.
- GitHub source code integration.
- Automated application testing.
- Docker image creation.
- Docker container deployment.
- Application deployment on AWS EC2.
- Pipeline execution monitoring and verification.

## 7. Conclusion

This project demonstrates how Jenkins and Docker can be integrated to automate the build, test, and deployment stages of a Node.js application.

It provides practical experience with CI/CD automation, containerization, GitHub integration, and cloud-based application deployment.