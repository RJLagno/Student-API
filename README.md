# Simple Student Information API

## 1. Project Overview
This is a simple API that displays student information. It is used to demonstrate Continuous Integration and Continuous Deployment (CI/CD).

## 2. Tools Used
- Node.js and Express: create and run the API.
- GitHub: store the project code.
- GitHub Actions: automatically build and test the API.
- Render: host the API online.

## 3. How to Run the API on Your Computer
1. Install Node.js.
2. Open the project folder in a terminal.
3. Run `npm install`.
4. Run `npm start`.
5. Open `http://localhost:3000` in your browser.

Available API endpoints:
- `/` - checks if the API is running.
- `/api/students` - displays all students.
- `/api/students/1` - displays the student with ID 1.

## 4. How to Run the Tests
Open the terminal in the project folder and run:

`npm test`

The tests check if the API responds correctly and if an unknown student returns a not-found response.

## 5. CI/CD Configuration
The workflow file is located at `.github/workflows/ci-cd.yml`.

GitHub Actions starts the workflow when code is pushed to the `main` branch or when a pull request is made to `main`.

The pipeline follows these steps:

1. Get the project code from GitHub.
2. Set up Node.js.
3. Install the required packages.
4. Build and check the API.
5. Run the unit and integration tests.
6. Create and save a deployable package.
7. If the changes are pushed to `main` and the tests pass, the deployment job runs.

## 6. Deployment Setup (Render)
1. Upload this project to a GitHub repository.
2. Create a Web Service in Render and connect your GitHub repository.
3. Set the Build Command to `npm install`.
4. Set the Start Command to `npm start`.
5. In Render, create a Deploy Hook and copy its URL.
6. In GitHub, open the repository's Settings, then Secrets and variables, then Actions, then Variables.
7. Add a variable named `RENDER_DEPLOY_HOOK_URL` and paste the Deploy Hook URL.
8. Add another variable named `RENDER_SERVICE_URL` containing your public service URL, such as `https://your-service-name.onrender.com`.

The workflow uses the deploy hook after successful tests. It then checks whether the public API responds.

## 7. How to Manually Trigger the Pipeline
Make a small change to `app.js`, save it, and push the change to the `main` branch. GitHub Actions will start automatically.

You can also open the repository's Actions tab to view the workflow run.

## 8. Demonstration
For the demonstration:
1. Open the API website and show that it is running.
2. Make a small change to the API message.
3. Push the change to GitHub.
4. Open the Actions tab and show the build and tests running.
5. After the workflow succeeds, show the updated API on Render.

## 9. Conclusion
This project shows how CI/CD makes API development easier. GitHub Actions automatically checks the code and runs tests. When the tests pass, the API can be deployed to Render.
