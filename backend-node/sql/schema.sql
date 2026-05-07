-- =====================================================================
-- MediVault — Raw MySQL schema (alternative to Sequelize sync)
-- Use this if you prefer to create the schema by hand instead of running
-- `npm run seed` which uses sequelize.sync().
-- =====================================================================

CREATE DATABASE IF NOT EXISTS medivault
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE medivault;

-- ----------------------------------------------------------- USERS ---
CREATE TABLE IF NOT EXISTS users (
  id                VARCHAR(40)   PRIMARY KEY,
  email             VARCHAR(120)  NOT NULL UNIQUE,
  password_hash     VARCHAR(255)  NOT NULL,
  role              ENUM('admin','doctor','receptionist','patient') NOT NULL,
  name              VARCHAR(120)  NOT NULL,
  phone             VARCHAR(40)   NULL,
  avatar            VARCHAR(500)  NULL,
  title             VARCHAR(120)  NULL,
  -- Doctor fields
  specialty         VARCHAR(80)   NULL,
  experience        INT           NULL,
  rating            DECIMAL(3,2)  NULL,
  fee               DECIMAL(10,2) NULL,
  available         TINYINT(1)    DEFAULT 1,
  -- Patient fields
  age               INT           NULL,
  gender            ENUM('Female','Male','Other') NULL,
  blood_group       VARCHAR(5)    NULL,
  dob               DATE          NULL,
  address           TEXT          NULL,
  allergies         TEXT          NULL,
  emergency_contact VARCHAR(120)  NULL,
  last_visit        DATE          NULL,
  -- Receptionist fields
  shift             ENUM('Morning','Evening','Night') NULL,
  active            TINYINT(1)    DEFAULT 1,
  created_at        DATETIME      DEFAULT CURRENT_TIMESTAMP,
  updated_at        DATETIME      DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_users_role (role),
  INDEX idx_users_email (email)
) ENGINE=InnoDB;

-- ----------------------------------------------------- APPOINTMENTS ---
CREATE TABLE IF NOT EXISTS appointments (
  id          VARCHAR(40)   PRIMARY KEY,
  patient_id  VARCHAR(40)   NOT NULL,
  doctor_id   VARCHAR(40)   NOT NULL,
  date        DATE          NOT NULL,
  time        VARCHAR(5)    NOT NULL,
  status      ENUM('pending','confirmed','completed','cancelled') DEFAULT 'confirmed',
  reason      VARCHAR(255)  NULL,
  token       VARCHAR(20)   NULL,
  fee         DECIMAL(10,2) NULL,
  created_at  DATETIME      DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME      DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_appt_patient FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_appt_doctor  FOREIGN KEY (doctor_id)  REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_appt_patient (patient_id),
  INDEX idx_appt_doctor  (doctor_id),
  INDEX idx_appt_date    (date),
  INDEX idx_appt_status  (status)
) ENGINE=InnoDB;

-- ---------------------------------------------------- PRESCRIPTIONS ---
CREATE TABLE IF NOT EXISTS prescriptions (
  id          VARCHAR(40)   PRIMARY KEY,
  patient_id  VARCHAR(40)   NOT NULL,
  doctor_id   VARCHAR(40)   NOT NULL,
  date        DATE          NOT NULL,
  status      ENUM('ready','filled') DEFAULT 'ready',
  diagnosis   VARCHAR(255)  NOT NULL,
  notes       TEXT          NULL,
  created_at  DATETIME      DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME      DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_rx_patient FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_rx_doctor  FOREIGN KEY (doctor_id)  REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_rx_patient (patient_id),
  INDEX idx_rx_doctor  (doctor_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS prescription_medicines (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  prescription_id VARCHAR(40) NOT NULL,
  name            VARCHAR(120) NOT NULL,
  dosage          VARCHAR(60)  NULL,
  frequency       VARCHAR(60)  NULL,
  duration        VARCHAR(60)  NULL,
  created_at      DATETIME     DEFAULT CURRENT_TIMESTAMP,
  updated_at      DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_med_rx FOREIGN KEY (prescription_id) REFERENCES prescriptions(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ----------------------------------------------------- QUEUE TOKENS ---
CREATE TABLE IF NOT EXISTS queue_tokens (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  token         VARCHAR(20)   NOT NULL,
  patient_id    VARCHAR(40)   NOT NULL,
  doctor_id     VARCHAR(40)   NOT NULL,
  patient_name  VARCHAR(120)  NULL,
  doctor_name   VARCHAR(120)  NULL,
  status        ENUM('waiting','active','done') DEFAULT 'waiting',
  waited_min    INT           DEFAULT 0,
  date          DATE          NOT NULL,
  created_at    DATETIME      DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME      DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_queue_date   (date),
  INDEX idx_queue_status (status)
) ENGINE=InnoDB;

-- ----------------------------------------------------- NOTIFICATIONS ---
CREATE TABLE IF NOT EXISTS notifications (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_id    VARCHAR(40) NOT NULL,
  title      VARCHAR(255) NOT NULL,
  body       TEXT,
  type       ENUM('info','success','warning') DEFAULT 'info',
  channel    ENUM('email','sms','push') DEFAULT 'push',
  is_read    TINYINT(1)  DEFAULT 0,
  created_at DATETIME    DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_notif_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_notif_user (user_id),
  INDEX idx_notif_read (is_read)
) ENGINE=InnoDB;
