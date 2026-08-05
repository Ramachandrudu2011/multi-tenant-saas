const db = require("../config/db");

// Add Tenant
exports.addTenant = (req, res) => {
  const {
    company_name,
    owner_name,
    email,
    phone,
    address,
    plan,
  } = req.body;

  const sql = `
    INSERT INTO tenants
    (company_name, owner_name, email, phone, address, plan)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      company_name,
      owner_name,
      email,
      phone,
      address,
      plan,
    ],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        message: "Tenant Added Successfully",
      });
    }
  );
};

// Get All Tenants
exports.getTenants = (req, res) => {
  db.query(
    "SELECT * FROM tenants ORDER BY id DESC",
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
};

// ================= Update Tenant =================

exports.updateTenant = (req, res) => {

  const { id } = req.params;

  const {
    company_name,
    owner_name,
    email,
    phone,
    address,
    plan,
    status
  } = req.body;

  const sql = `
    UPDATE tenants
    SET
      company_name=?,
      owner_name=?,
      email=?,
      phone=?,
      address=?,
      plan=?,
      status=?
    WHERE id=?
  `;

  db.query(
    sql,
    [
      company_name,
      owner_name,
      email,
      phone,
      address,
      plan,
      status,
      id
    ],
    (err) => {

      if(err){
        return res.status(500).json(err);
      }

      res.json({
        success:true,
        message:"Tenant Updated Successfully"
      });

    }
  );

};


// ================= Delete Tenant =================

exports.deleteTenant=(req,res)=>{

const {id}=req.params;

db.query(

"DELETE FROM tenants WHERE id=?",

[id],

(err)=>{

if(err){
return res.status(500).json(err);
}

res.json({

success:true,
message:"Tenant Deleted Successfully"

});

}

);

};