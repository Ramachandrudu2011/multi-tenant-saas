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

// ================= Suspend Tenant =================

exports.suspendTenant = (req, res) => {
    const { id } = req.params;

    db.query(
        `UPDATE tenants
         SET status = 'Suspended'
         WHERE id = ?`,
        [id],
        (err, result) => {

            if (err) {
                console.log("SUSPEND TENANT ERROR:", err);

                return res.status(500).json({
                    success: false,
                    message: "Failed to suspend tenant",
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Tenant not found",
                });
            }

            res.json({
                success: true,
                message: "Tenant Suspended Successfully",
            });
        }
    );
};


// ================= Activate Tenant =================

exports.activateTenant = (req, res) => {
    const { id } = req.params;

    db.query(
        `UPDATE tenants
         SET status = 'Active'
         WHERE id = ?`,
        [id],
        (err, result) => {

            if (err) {
                console.log("ACTIVATE TENANT ERROR:", err);

                return res.status(500).json({
                    success: false,
                    message: "Failed to activate tenant",
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Tenant not found",
                });
            }

            res.json({
                success: true,
                message: "Tenant Activated Successfully",
            });
        }
    );
};