const express = require('express');
const cors = require('cors');
const axios = require('axios');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Supabase Database (FREE)
const supabase = createClient(
  'https://hxibhwckuhpcbrpqjotk.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh4aWJod2NrdWhwY2JycHFqb3RrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAzNDMyMjgsImV4cCI6MjA3NTkxOTIyOH0.4UO9xeQdM7nHfeEREz5hSlUJL9-o2Pln4KcONQNzuTE' // I'll show you how to get this FREE
);

// API Key
const WEATHER_API_KEY = 'd306c96320dc025afaf1b975cee3c527';

// Cache for reducing API calls
let cache = {};
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

// Get weather data (with caching)
app.get('/api/weather/:city', async (req, res) => {
  const { city } = req.params;
  
  // Check cache first
  const cached = cache[city.toLowerCase()];
  if (cached && (Date.now() - cached.timestamp < CACHE_DURATION)) {
    return res.json(cached.data);
  }
  
  try {
    // Fetch from Weather API
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${WEATHER_API_KEY}`
    );
    
    const weatherData = {
      city: response.data.name,
      country: response.data.sys.country,
      temperature: Math.round(response.data.main.temp),
      description: response.data.weather[0].description,
      humidity: response.data.main.humidity,
      wind: response.data.wind.speed,
      feels_like: Math.round(response.data.main.feels_like),
      pressure: response.data.main.pressure,
      icon: response.data.weather[0].icon,
      timestamp: Date.now()
    };
    
    // Store in cache
    cache[city.toLowerCase()] = {
      data: weatherData,
      timestamp: Date.now()
    };
    
    // Save search to database
    await supabase
      .from('search_history')
      .insert([{ city: city.toLowerCase(), searched_at: new Date() }]);
    
    res.json(weatherData);
    
  } catch (error) {
    res.status(404).json({ error: 'City not found' });
  }
});

// Get search history
app.get('/api/history', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('search_history')
      .select('*')
      .order('searched_at', { ascending: false })
      .limit(10);
    
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});