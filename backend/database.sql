-- Photo Gallery Database Setup
-- Run this script to create the database and table

CREATE DATABASE IF NOT EXISTS photoGallery;
USE photoGallery;

CREATE TABLE IF NOT EXISTS gallery (
    id INT AUTO_INCREMENT PRIMARY KEY,
    filename VARCHAR(255) NOT NULL,
    url VARCHAR(500) NOT NULL,
    thumbUrl VARCHAR(500) NOT NULL,
    size BIGINT NOT NULL,
    type VARCHAR(50) NOT NULL,
    uploadTime TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
