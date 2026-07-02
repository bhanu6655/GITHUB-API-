const express = require('express');
const cors = require('cors');
const axios = require('axios');
const dbPromise = require('./db');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());



app.post('/api/profiles/analyze/:username', async (req, res) => {
  const { username } = req.params;
  if (!username) {
    return res.status(400).json({ error: 'Username is required' });
  }

  try {
    const response = await axios.get(`https://api.github.com/users/${username}`);
    const data = response.data;

    const {
      login,
      name,
      bio,
      public_repos,
      followers,
      following,
      company,
      location,
      created_at
    } = data;

    const query = `
      INSERT INTO profiles (username, name, bio, public_repos, followers, following, company, location, github_created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(username) DO UPDATE SET
        name = excluded.name,
        bio = excluded.bio,
        public_repos = excluded.public_repos,
        followers = excluded.followers,
        following = excluded.following,
        company = excluded.company,
        location = excluded.location,
        github_created_at = excluded.github_created_at,
        analyzed_at = CURRENT_TIMESTAMP
    `;

    let dateObj = new Date(created_at);
    let isoString = dateObj.toISOString();
    let slicedString = isoString.slice(0, 19);
    let githubCreatedAt = slicedString.replace('T', ' ');

    const values = [
      login, 
      name, 
      bio, 
      public_repos, 
      followers, 
      following, 
      company, 
      location, 
      githubCreatedAt
    ];

    const db = await dbPromise;
    await db.run(query, values);

    res.status(200).json({
      message: 'Profile analyzed and saved successfully',
      data: {
        username: login,
        name,
        bio,
        public_repos,
        followers,
        following,
        company,
        location,
        github_created_at: created_at
      }
    });

  } catch (error) {
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ error: 'GitHub user not found' });
    }
    console.error('Error analyzing profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/profiles', async (req, res) => {
  try {
    const db = await dbPromise;
    const rows = await db.all('SELECT * FROM profiles ORDER BY analyzed_at DESC');
    res.status(200).json({
      count: rows.length,
      data: rows
    });
  } catch (error) {
    console.error('Error fetching profiles:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/profiles/:username', async (req, res) => {
  const { username } = req.params;
  try {
    const db = await dbPromise;
    const rows = await db.all('SELECT * FROM profiles WHERE username = ?', [username]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Profile not found in database' });
    }
    res.status(200).json({
      data: rows[0]
    });
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'API is running' });
});

app.use((req, res, next) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`Server Running at http://localhost:${PORT}/`);
});
