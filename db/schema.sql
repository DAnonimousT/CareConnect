CREATE DATABASE IF NOT EXISTS care_marketplace
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE care_marketplace;

CREATE TABLE IF NOT EXISTS users (
  id CHAR(36) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('client', 'caregiver', 'both') NOT NULL DEFAULT 'client',
  phone VARCHAR(40) NULL,
  bio TEXT NULL,
  profile_image VARCHAR(500) NULL,
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS care_categories (
  id VARCHAR(40) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  short_name VARCHAR(50) NOT NULL,
  description TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS caregiver_profiles (
  user_id CHAR(36) PRIMARY KEY,
  headline VARCHAR(180) NOT NULL,
  hourly_rate DECIMAL(10,2) NOT NULL,
  rate_unit VARCHAR(20) NOT NULL DEFAULT '/hr',
  experience VARCHAR(160) NOT NULL,
  availability VARCHAR(255) NOT NULL,
  location VARCHAR(160) NOT NULL,
  highlights JSON NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS caregiver_profile_categories (
  caregiver_id CHAR(36) NOT NULL,
  category_id VARCHAR(40) NOT NULL,
  PRIMARY KEY (caregiver_id, category_id),
  FOREIGN KEY (caregiver_id) REFERENCES caregiver_profiles(user_id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES care_categories(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS job_listings (
  id CHAR(36) PRIMARY KEY,
  client_id CHAR(36) NOT NULL,
  category_id VARCHAR(40) NOT NULL,
  title VARCHAR(180) NOT NULL,
  description TEXT NOT NULL,
  location VARCHAR(160) NOT NULL,
  rate DECIMAL(10,2) NOT NULL,
  rate_unit VARCHAR(20) NOT NULL DEFAULT '/hr',
  experience VARCHAR(160) NOT NULL,
  availability VARCHAR(255) NOT NULL,
  highlights JSON NULL,
  status ENUM('open', 'booked', 'completed') NOT NULL DEFAULT 'open',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES care_categories(id) ON DELETE RESTRICT,
  INDEX job_listing_browse (status, category_id, created_at)
);

CREATE TABLE IF NOT EXISTS bookings (
  id CHAR(36) PRIMARY KEY,
  job_listing_id CHAR(36) NOT NULL,
  caregiver_id CHAR(36) NOT NULL,
  status ENUM('pending', 'accepted', 'declined', 'completed') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY one_application_per_caregiver (job_listing_id, caregiver_id),
  FOREIGN KEY (job_listing_id) REFERENCES job_listings(id) ON DELETE CASCADE,
  FOREIGN KEY (caregiver_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS reviews (
  id CHAR(36) PRIMARY KEY,
  reviewer_id CHAR(36) NOT NULL,
  reviewee_id CHAR(36) NOT NULL,
  booking_id CHAR(36) NOT NULL UNIQUE,
  rating TINYINT NOT NULL,
  comment TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT review_rating_range CHECK (rating BETWEEN 1 AND 5),
  FOREIGN KEY (reviewer_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (reviewee_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS conversations (
  id CHAR(36) PRIMARY KEY,
  participant_one_id CHAR(36) NOT NULL,
  participant_two_id CHAR(36) NOT NULL,
  listing_id CHAR(36) NOT NULL,
  listing_type ENUM('job', 'caregiver') NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY one_conversation_per_listing (participant_one_id, participant_two_id, listing_id),
  INDEX conversation_participant_one (participant_one_id, updated_at),
  INDEX conversation_participant_two (participant_two_id, updated_at),
  FOREIGN KEY (participant_one_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (participant_two_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS messages (
  id CHAR(36) PRIMARY KEY,
  conversation_id CHAR(36) NOT NULL,
  sender_id CHAR(36) NOT NULL,
  body TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  read_at TIMESTAMP NULL,
  INDEX message_conversation (conversation_id, created_at),
  FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE,
  FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE
);
