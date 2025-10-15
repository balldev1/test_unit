const pool = require("../db");

const createCompany = async (data) => {
  const {
    user_id,
    type,
    company_name,
    tax_id,
    address_no,
    moo,
    village,
    soi,
    road,
    subdistrict,
    district,
    province,
    zipcode,
    contact_prefix,
    contact_firstname,
    contact_lastname,
    phone,
    email,
    ref_code,
  } = data;

  const result = await pool.query(
    `INSERT INTO companies (
       user_id, company_name, tax_id,type,
       address_no, moo, village, soi, road,
       subdistrict, district, province, zipcode,
       contact_prefix, contact_firstname, contact_lastname,
       phone, email, ref_code
     ) VALUES (
       $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18
     ) RETURNING *`,
    [
      user_id,
      type,
      company_name,
      tax_id,
      address_no,
      moo,
      village,
      soi,
      road,
      subdistrict,
      district,
      province,
      zipcode,
      contact_prefix,
      contact_firstname,
      contact_lastname,
      phone,
      email,
      ref_code,
    ]
  );
  return result.rows[0];
};

const getCompanyByUserId = async (user_id) => {
  const result = await pool.query(
    "SELECT * FROM companies WHERE user_id = $1",
    [user_id]
  );
  return result.rows[0];
};

module.exports = {
  createCompany,
  getCompanyByUserId,
};
