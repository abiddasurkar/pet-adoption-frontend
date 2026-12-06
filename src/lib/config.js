const isProd = process.env.NODE_ENV === 'production';

export const BASE_PATH = isProd ? '/pet-adoption-frontend' : '';

export const SITE_URL = 'https://abiddasurkar.github.io/pet-adoption-frontend';

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.REACT_APP_API_URL ||
  'http://localhost:5000';

export const GOOGLE_CLIENT_ID =
  process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
  process.env.REACT_APP_GOOGLE_CLIENT_ID ||
  '758239824773-8g5ata2g7l1gnaukhmd0qt8eqfc342u3.apps.googleusercontent.com';

const config = {
  BASE_PATH,
  SITE_URL,
  API_BASE_URL,
  GOOGLE_CLIENT_ID,
};

export default config;
