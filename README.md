# Gumroad Gmail Sidebar Add-on

A Gmail Add-on to fetch customer information (purchase details and license keys) from Gumroad and display them in the Gmail sidebar.

## Prerequisites

1.  **Node.js & npm** installed.
2.  **Google Apps Script API enabled**: Go to [https://script.google.com/home/usersettings](https://script.google.com/home/usersettings) and toggle it **On**.

## Getting Started

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Login to Google**:
    ```bash
    npm run login
    ```

3.  **Create the Apps Script project**:
    ```bash
    npm run create
    ```

4.  **Push the code**:
    ```bash
    npm run push
    ```

## Usage

1.  Open [script.google.com](https://script.google.com) and find your new project "Gumroad Gmail Add-on".
2.  In the Apps Script editor, go to **Deploy** > **Test deployments**.
3.  Install the test deployment for Gmail.
4.  Open Gmail and click on an email.
5.  Open the Gumroad sidebar add-on.
6.  Go to **Settings** and enter your **Gumroad Access Token** (found in Gumroad Settings > Advanced).
7.  Now, when you open an email from a customer, their purchase details will be displayed!

## Tech Stack

-   **TypeScript**: Modern JS development.
-   **clasp**: Google Apps Script CLI.
-   **Cards Service**: Gmail Add-on UI.
-   **Gumroad API v2**: Customer data fetching.
