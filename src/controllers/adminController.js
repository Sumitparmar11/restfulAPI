import adminModel from "../models/admin.js";
import multer from "multer";
import axios from "axios";
import employeeModel from "../models/employee.js";

class adminController {
  static adminDashboard = async (req, res) => {
    const theme = req.cookies.theme || "Light";
    const welcomeMsg = req.cookies.welcomeMessage || null;
    axios
      .get("http://localhost:3000/api/admins")
      .then(function (response) {
        console.log(response.data);
        res.render("adminDashboard", {
          admins: response.data,
          theme,
          welcomeMsg,
        });
      })
      .catch(function (error) {
        console.log(error);
        res.status(500).send("Error fetching admin");
      });
  };
  static listAdmins = async (req, res) => {
    try {
      if (req.query.id) {
        // finding one record by id
        const id = req.query.id;
        adminModel
          .findById(id)
          .then((data) => {
            if (!data) {
              res.status(404).send({ message: " User Not Found with id" + id });
            } else {
              res.send(data);
            }
          })
          .catch((err) => {
            res.status(500).send({ message: "Erroe retriving with id" + id });
          });
      } else {
        // getting all records
        adminModel
          .find()
          .then((admins) => {
            res.send(admins);
          })
          .catch((err) => {
            res.status(500).send({
              message:
                err.message ||
                "Error occured while retriving employee information",
            });
          });
      }
    } catch (error) {
      console.log(error);
    }
  };

  static home = async (req, res) => {
    res.render("index");
  };
  //Login Starts from here
  static login = async (req, res) => {
    res.render("login");
  };
  static checkLogin = async (req, res) => {
    try {
      const { email, password } = req.body;
      const result = await adminModel.findOne({ email: email });
      // console.log(result)
      if (result != null) {
        if (result.password === password) {
          // storing employeeID in session
          req.session.adminId = result._id.toString();
          // res.send(`<h1>Login Successful...${result}</h1>`);
          // res.cookie("adminId",result._id.toString(),{
          //   httpOnly: true, // Cannot be accessed via javascript in browser
          //   secure:false,
          //   maxAge: 24*60*60*1000 // 1 day life
          // })

          res.cookie("theme", "dark", {
            httpOnly: false,
            maxAge: 24 * 60 * 60 * 1000, // 1 day life
          });
          res.cookie("welcomeMessage", `Welcome Mr/Mrs. ${result.name}!`, {
            maxAge: 10 * 1000, // 10 second
          });
          res.redirect("/adminDashboard");
        } else {
          res.send(`<h1>Invalid Password</h1>`);
        }
      } else {
        res.send(`<h1>Invalid Email</h1>`);
      }
    } catch (err) {
      console.log(err);
      res.status(500).send("Error to login");
    }
  };

  static isLoggedIn = (req, res, next) => {
    if (!req.session.adminId) {
      return res.redirect("/login");
    }
    next();
  };
  // Login ends here

  static logout = (req, res) => {
    res.clearCookie("adminId");
    res.redirect("/login");
  };

  // Registration starts from here
  static registration = async (req, res) => {
    res.render("registration");
  };

  static upload = multer({
    storage: multer.diskStorage({
      destination: (req, res, cb) => {
        //cb => callback function
        cb(null, "src/statics/uploads");
      },
      filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
      },
    }),
  }).single("profileImage");
  static createAdminDocument = async (req, res) => {
    try {
      const documentA = new adminModel({
        name: req.body.name,
        gender: req.body.gender,
        email: req.body.email,
        password: req.body.password,
        status: req.body.status,
        profileImage: req.file ? req.file.filename : null,
      });
      await documentA.save();
      // console.log("Admin Document Created Successfully");
      res.redirect("/adminDashboard");
    } catch (err) {
      console.log(err);
      res.status(500).send("Error Saving Admin");
    }
  };
  // Registration ends
  static deleteAdminDocument = async (req, res) => {
    try {
      const id = req.params.id;
      adminModel
        .findByIdAndDelete(id)
        .then((data) => {
          if (!data) {
            res.status(404).send({
              message: `Cannot delete with id ${id}. May be it is wrong`,
            });
          } // end of if
          else {
            res.send({
              message: "Employee deleted successfully",
            });
          } // end of else
        })
        .catch((err) => {
          res
            .status(500)
            .send({ message: "Could not delete emoloyee with id" + id });
        });
    } catch (error) {
      // end of try
      console.log(error);
    }
  };

  static help = async (req, res) => {
    res.render("help");
  };

  // Admin Dashboard starts from here
  // static adminDashboard = async (req, res) => {
  //   res.render("adminDashboard");
  // };

  static addAdmin = async (req, res) => {
    res.render("addAdmin");
  };

  static getupdateAdmin = async (req, res) => {
    console.log("update admin called with id" + req.query.id);
    try {
      axios
        .get("http://localhost:3000/api/admins", {
          params: { id: req.query.id },
        })
        .then(function (admindata) {
          res.render("updateAdmin", { admins: admindata.data });
        })
        .catch((err) => {
          res.send(err);
        });
    } catch (error) {
      console.log(error);
    }
  };

  static updateAdminDocument = async (req, res) => {
    try {
      const id = req.params.id;
      if (!req.query) {
        return res
          .status(400)
          .send({ message: "Data to update can not be empty" });
      }
      const profileImage = req.file ? req.file.filename : req.body.imagecheck;
      const updatedata = {
        name: req.body.name,
        gender: req.body.gender,
        email: req.body.email,
        password: req.body.password,
        status: req.body.status,
        profileImage: profileImage,
      };
      const data = await adminModel.findByIdAndUpdate(id, updatedata, {
        useFindAndModify: false,
      });
      if (!data) {
        return res
          .status(404)
          .send({
            message: `Cannot update Admin with id ${id}. Maybe Admin nopt found`,
          });
      }
      res.send({ message: "Admin updated successfully..", data });
      // res.redirect('/employeeDashboard')
    } catch (err) {
      console.log("update Admin error:", error);
      res.status(500).send({ message: "Error updating Admin information" });
    }
  };
}
export default adminController;
