import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const usersFilePath = path.join(__dirname, 'users.json');
const propertiesFilePath = path.join(__dirname, 'properties.json');
const applicationsFilePath = path.join(__dirname, 'applications.json');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'nyumbahub-secret';

function readUsers() {
  if (!fs.existsSync(usersFilePath)) {
    return [];
  }

  const raw = fs.readFileSync(usersFilePath, 'utf8');
  return JSON.parse(raw);
}

function writeUsers(users) {
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
}

function readProperties() {
  if (!fs.existsSync(propertiesFilePath)) {
    return [];
  }

  const raw = fs.readFileSync(propertiesFilePath, 'utf8');
  return JSON.parse(raw);
}

function writeProperties(properties) {
  fs.writeFileSync(propertiesFilePath, JSON.stringify(properties, null, 2));
}

function readApplications() {
  if (!fs.existsSync(applicationsFilePath)) {
    return [];
  }

  const raw = fs.readFileSync(applicationsFilePath, 'utf8');
  return JSON.parse(raw);
}

function writeApplications(applications) {
  fs.writeFileSync(applicationsFilePath, JSON.stringify(applications, null, 2));
}

function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token provided.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (_error) {
    return res.status(401).json({ message: 'Invalid token.' });
  }
}

function requireAdmin(req, res, next) {
  const users = readUsers();
  const currentUser = users.find((item) => item.id === req.user.id);
  if (!currentUser || currentUser.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required.' });
  }
  next();
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/auth/register', async (req, res) => {
  const { fullName, email, phone, password, role } = req.body;

  if (!fullName || !email || !phone || !password) {
    return res.status(400).json({ message: 'Please fill in all required fields.' });
  }

  const users = readUsers();
  const existingUser = users.find((user) => user.email.toLowerCase() === email.toLowerCase());

  if (existingUser) {
    return res.status(409).json({ message: 'An account with this email already exists.' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = {
    id: Date.now(),
    fullName,
    email: email.toLowerCase(),
    phone,
    role: role || 'tenant',
    password: hashedPassword,
  };

  users.push(newUser);
  writeUsers(users);

  const token = jwt.sign({ id: newUser.id, email: newUser.email }, JWT_SECRET, { expiresIn: '7d' });

  res.status(201).json({
    message: 'Account created successfully.',
    token,
    user: {
      id: newUser.id,
      fullName: newUser.fullName,
      email: newUser.email,
      role: newUser.role,
    },
  });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const users = readUsers();
  const user = users.find((item) => item.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    return res.status(401).json({ message: 'No account found with that email. Please register first.' });
  }

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) {
    return res.status(401).json({ message: 'Incorrect password.' });
  }

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });

  res.json({
    message: 'Login successful.',
    token,
    user: {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    },
  });
});

app.get('/api/auth/me', authenticateToken, (req, res) => {
  const users = readUsers();
  const user = users.find((item) => item.id === req.user.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found.' });
  }

  res.json({
    user: {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    },
  });
});

app.get('/api/properties', (_req, res) => {
  const properties = readProperties();
  res.json({ properties });
});

app.get('/api/properties/:id', (req, res) => {
  const properties = readProperties();
  const property = properties.find((item) => item.id === Number(req.params.id));

  if (!property) {
    return res.status(404).json({ message: 'Property not found.' });
  }

  res.json({ property });
});

app.post('/api/properties', authenticateToken, requireAdmin, (req, res) => {
  const { title, location, price, bedrooms, bathrooms, type, description, image } = req.body;

  if (!title || !location || !price || !bedrooms || !bathrooms || !type || !description || !image) {
    return res.status(400).json({ message: 'All property fields are required.' });
  }

  const properties = readProperties();
  const newProperty = {
    id: Date.now(),
    title,
    location,
    price,
    bedrooms: Number(bedrooms),
    bathrooms: Number(bathrooms),
    type,
    description,
    image,
    ownerId: req.user.id,
    createdAt: new Date().toISOString(),
  };

  properties.push(newProperty);
  writeProperties(properties);

  res.status(201).json({ property: newProperty });
});

app.post('/api/properties/:id/apply', authenticateToken, (req, res) => {
  const { message } = req.body;
  const propertyId = Number(req.params.id);
  const users = readUsers();
  const property = readProperties().find((item) => item.id === propertyId);

  if (!property) {
    return res.status(404).json({ message: 'Property not found.' });
  }

  const applicant = users.find((item) => item.id === req.user.id);
  if (!applicant || applicant.role !== 'tenant') {
    return res.status(403).json({ message: 'Only tenants may apply for a property.' });
  }

  const applications = readApplications();
  const existing = applications.find((app) => app.propertyId === propertyId && app.userId === applicant.id);
  if (existing) {
    return res.status(409).json({ message: 'You have already applied for this property.' });
  }

  const newApplication = {
    id: Date.now(),
    propertyId,
    userId: applicant.id,
    applicantName: applicant.fullName,
    applicantEmail: applicant.email,
    message: message || '',
    createdAt: new Date().toISOString(),
  };

  applications.push(newApplication);
  writeApplications(applications);

  res.status(201).json({ application: newApplication });
});

app.get('/api/properties/:id/applications', authenticateToken, (req, res) => {
  const propertyId = Number(req.params.id);
  const properties = readProperties();
  const property = properties.find((item) => item.id === propertyId);

  if (!property) {
    return res.status(404).json({ message: 'Property not found.' });
  }

  if (property.ownerId !== req.user.id) {
    return res.status(403).json({ message: 'Only the property owner can view applications.' });
  }

  const applications = readApplications().filter((app) => app.propertyId === property.id);
  res.json({ applications });
});

app.get('/api/properties/my', authenticateToken, (req, res) => {
  const properties = readProperties().filter((item) => item.ownerId === req.user.id);
  res.json({ properties });
});

app.get('/api/admin/users', authenticateToken, requireAdmin, (req, res) => {
  const users = readUsers().map((user) => ({
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    phone: user.phone,
  }));

  res.json({ users, count: users.length });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
