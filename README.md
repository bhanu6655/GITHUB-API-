# GitHub Analyzer API

A robust Node.js and Express API designed to fetch, analyze, and store GitHub user profiles locally.

This project was built to quickly grab a user's GitHub data (using the official public GitHub API) and securely save it to a local SQLite database for future reference and analysis.

## Features

- **Fetch GitHub Data**: Grabs public profile information including name, bio, repository count, followers, and account creation date.
- **Zero-Setup Database**: Uses **SQLite** so you don't need to install, configure, or run a separate database server. It creates a local `database.sqlite` file automatically!
- **RESTful Endpoints**: Clean and simple endpoints to view saved profiles or trigger new analyses.
- **Upsert Logic**: Automatically updates a profile's data in the database if they have already been analyzed before.

## Prerequisites

- [Node.js](https://nodejs.org/) installed on your machine.

## Installation

1. Clone or download this project folder.
2. Open a terminal in the project folder and install the dependencies:
   ```bash
   npm install
   ```

## Running the Server

Start the API server by running:

```bash
node index.js
```
The server will start on **port 3000** (`http://localhost:3000`).

## API Endpoints

You can easily test all these endpoints using the provided `requests.http` file if you have the REST Client extension installed in VS Code.

### 1. Analyze a Profile
Fetches a user from GitHub and saves their data to your database.
- **URL**: `/api/profiles/analyze/:username`
- **Method**: `POST`
- **Example**: `curl -X POST http://localhost:3000/api/profiles/analyze/octocat`

### 2. Get All Saved Profiles
Retrieves all the GitHub profiles you have saved in your local database, ordered by the most recently analyzed.
- **URL**: `/api/profiles`
- **Method**: `GET`
- **Example**: `curl http://localhost:3000/api/profiles`

### 3. Get a Specific Saved Profile
Retrieves the saved database record for a specific GitHub username.
- **URL**: `/api/profiles/:username`
- **Method**: `GET`
- **Example**: `curl http://localhost:3000/api/profiles/octocat`

### 4. Health Check
Quickly checks if the API server is turned on and responsive.
- **URL**: `/health`
- **Method**: `GET`
- **Example**: `curl http://localhost:3000/health`

## Built With
- **Node.js** & **Express** - For the backend web framework
- **SQLite** - For the zero-configuration local database
- **Axios** - For making HTTP requests to the public GitHub API
