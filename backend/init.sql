CREATE DATABASE IF NOT EXISTS moviesdb;
USE moviesdb;
CREATE TABLE IF NOT EXISTS movies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  director VARCHAR(255),
  year INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO movies (title, director, year) VALUES
  ('The Matrix','The Wachowskis',1999),
  ('Inception','Christopher Nolan',2010);
