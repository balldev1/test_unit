CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS companies (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(id),
    type VARCHAR(255) NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    tax_id VARCHAR(20),
    address_no VARCHAR(50) NOT NULL,
    moo VARCHAR(20),
    village VARCHAR(100),
    soi VARCHAR(100),
    road VARCHAR(100) NOT NULL,
    subdistrict VARCHAR(100) NOT NULL,
    district VARCHAR(100) NOT NULL,
    province VARCHAR(100) NOT NULL,
    zipcode VARCHAR(10) NOT NULL,
    contact_prefix VARCHAR(20) NOT NULL,
    contact_firstname VARCHAR(100) NOT NULL,
    contact_lastname VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100) NOT NULL,
    ref_code VARCHAR(50),
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now()
);
