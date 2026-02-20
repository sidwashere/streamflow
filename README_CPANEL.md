# How to Deploy to cPanel Node.js Environment

This guide explains how to deploy your React application to a cPanel hosting environment using the "Setup Node.js App" feature.

## Prerequisites

-   cPanel access with "Setup Node.js App" feature enabled.
-   Node.js version 18+ available on the server.

## Step 1: Prepare Your Application

1.  **Build the Application Locally**:
    Run the build command on your local machine to generate the `dist` folder.
    ```bash
    npm run build
    ```

2.  **Create a Zip File**:
    Select the following files/folders and compress them into a single `.zip` file:
    -   `dist/` (The folder containing your built website)
    -   `server.js` (The Node.js server file)
    -   `package.json` (Configuration file)
    -   `package-lock.json` (Dependency lock file)

    > **Note:** Do NOT include `node_modules`. We will install dependencies on the server.

## Step 2: Upload to cPanel

1.  Log in to your **cPanel**.
2.  Go to **File Manager**.
3.  Create a new folder for your app (e.g., `streamflow-app`) in your home directory (outside `public_html` is recommended for security, but inside is fine too).
4.  Upload your `.zip` file to this new folder.
5.  **Extract** the `.zip` file.

## Step 3: Configure Node.js App

1.  Go back to the cPanel main dashboard.
2.  Find and click on **Setup Node.js App** (under Software section).
3.  Click **Create Application**.
4.  Fill in the details:
    -   **Node.js version**: Select **18.x** or higher.
    -   **Application mode**: Select **Production**.
    -   **Application root**: Enter the path to your folder (e.g., `streamflow-app`).
    -   **Application URL**: Select the domain/subdomain you want to use.
    -   **Application startup file**: Enter `server.js`.
5.  Click **Create**.

## Step 4: Install Dependencies

1.  Once the app is created, scroll down to the "Detected configuration file" section.
2.  You should see `package.json` detected.
3.  Click the **Run NPM Install** button.
    -   This might take a few minutes. Wait for it to complete successfully.

## Step 5: Restart the Application

1.  After the installation is complete, scroll to the top of the page.
2.  Click the **Restart Application** button.

## Troubleshooting

-   **500 Error / App Not Starting**:
    -   Check the `stderr.log` file in your application root folder for error messages.
    -   Ensure you uploaded the `dist` folder correctly.
    -   Ensure `server.js` is set as the startup file.

-   **Static Files Not Loading (404)**:
    -   Ensure your `vite.config.ts` has `base: './'` (we already configured this).
    -   Ensure the `dist` folder exists and contains `index.html` and `assets/`.

Your website should now be live on your selected domain!
