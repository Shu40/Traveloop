// Mock Database Utility for Hackathon Demo
// This replaces real API calls with localStorage for instant response

const DELAY = 500; // Simulated network delay for realism

const getLocalDb = (key: string) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};

const setLocalDb = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Initialize mock data if not exists
if (typeof window !== 'undefined' && !localStorage.getItem('mock_trips')) {
  localStorage.setItem('mock_trips', JSON.stringify([]));
  localStorage.setItem('mock_users', JSON.stringify([
    { id: 'demo', name: 'Demo User', email: 'demo@traveloop.com', password: 'demo123' }
  ]));
}

export async function apiRequest(endpoint: string, options: RequestInit = {}) {
  // Simulate delay
  await new Promise(resolve => setTimeout(resolve, DELAY));

  const users = getLocalDb('mock_users') || [];
  const trips = getLocalDb('mock_trips') || [];

  // Signup
  if (endpoint === '/auth/signup') {
    const body = JSON.parse(options.body as string);
    const newUser = {
      id: Math.random().toString(36).substr(2, 9),
      name: body.name,
      email: body.email,
      password: body.password
    };
    users.push(newUser);
    setLocalDb('mock_users', users);
    return { token: 'mock-token-' + newUser.id, data: { user: newUser } };
  }

  // Login
  if (endpoint === '/auth/login') {
    const body = JSON.parse(options.body as string);
    const user = users.find((u: any) => u.email === body.email && u.password === body.password);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }
    return { token: 'mock-token-' + user.id, data: { user } };
  }

  // Get Trips
  if (endpoint === '/trips') {
    return { data: { trips } };
  }

  // Create Trip
  if (endpoint === '/trips' && options.method === 'POST') {
    const body = JSON.parse(options.body as string);
    const newTrip = {
      _id: Math.random().toString(36).substr(2, 9),
      ...body,
      createdAt: new Date().toISOString()
    };
    trips.push(newTrip);
    setLocalDb('mock_trips', trips);
    return { data: { trip: newTrip } };
  }

  throw new Error('Mock endpoint not implemented');
}
