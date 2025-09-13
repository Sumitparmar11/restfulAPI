import multer from "multer";
import employeeModel from "../models/employee.js";
import axios from "axios";

class employeeController {
  // employee dashboard starts
  static employeeDashboard = async (req, res) => {
    axios
      .get("http://localhost:3000/api/employees")
      .then(function (response) {
        console.log(response.data);
        res.render("employeeDashboard", { employees: response.data });
      })
      .catch(function (error) {
        console.log(error);
        res.status(500).send("Error fetching employees");
      });
  };

  static listEmployees = async (req, res) => {
    try {
      if (req.query.id) {
        // finding one record by id
        const id = req.query.id;
        employeeModel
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
        employeeModel
          .find()
          .then((employees) => {
            res.send(employees);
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

  // employee dashboard ends

  // add employee starts
  static addEmployee = async (req, res) => {
    res.render("addEmployee");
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

  static createEmployeeDocument = async (req, res) => {
    try {
      const document = new employeeModel({
        name: req.body.name,
        gender: req.body.gender,
        email: req.body.email,
        password: req.body.password,
        status: req.body.status,
        profileImage: req.file ? req.file.filename : null,
      });
      await document.save();
      // console.log("Employee Document Created Successfully");
      // res.send(document);
      res.redirect("/employeeDashboard");
    } catch (err) {
      console.log(err);
      res.status(500).send("Error Saving Employee");
    }
  };
  // add employee ends

  //update employee starts
  static getupdateEmployee = async (req, res) => {
    console.log("update employee called with id" + req.query.id);
    try {
      axios
        .get("http://localhost:3000/api/employees", {
          params: { id: req.query.id },
        })
        .then(function (employeedata) {
          res.render("updateEmployee", { employee: employeedata.data });
        })
        .catch((err) => {
          res.send(err);
        });
    } catch (error) {
      console.log(error);
    }
  };

  static updateEmployeeDocument = async (req, res) => {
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
      const data = await employeeModel.findByIdAndUpdate(id, updatedata, {
        useFindAndModify: false,
      });
      if (!data) {
        return res
          .status(404)
          .send({
            message: `Cannot update Employee with id ${id}. Maybe employee nopt found`,
          });
      }
      res.send({ message: "Employee updated successfully..", data });
    } catch (err) {
      console.log("update Employee error:", error);
      res.status(500).send({ message: "Error updating employee information" });
    }
  };
  //update employee ends

  // delete employee starts
  static deleteEmployeeDocument = async (req, res) => {
    try {
      const id = req.params.id;
      employeeModel
        .findByIdAndDelete(id)
        .then((data) => {
          if (!data) {
            res
              .status(404)
              .send({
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
  // delete employee ends
  static help = async (req, res) => {
    res.render("help");
  };
  // Admin Dashboard starts from here
}
export default employeeController;
