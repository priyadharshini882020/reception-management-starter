CREATE DATABASE IF NOT EXISTS reception_demo;
USE reception_demo;

CREATE TABLE members (
  member_id VARCHAR(20) PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  department VARCHAR(50) NOT NULL
);

CREATE TABLE reception_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  member_id VARCHAR(20),
  entry_type ENUM('Late Entry', 'Permission', 'Visitor') NOT NULL,
  remarks VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (member_id) REFERENCES members(member_id)
);

INSERT INTO members VALUES ('MEM101', 'Aarav Kumar', 'Grade 8 - A'), ('MEM102', 'Diya Nair', 'Grade 10 - B');
