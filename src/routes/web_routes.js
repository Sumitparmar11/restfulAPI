import express from 'express';
import adminController from '../controllers/adminController.js';
import employeeController from '../controllers/employeeController.js';

const router = express.Router();
router.get('/', adminController.home);
router.get("/login",adminController.login)
router.post("/login",adminController.checkLogin)
router.get("/registration",adminController.registration);
router.post("/registration",adminController.upload,adminController.createAdminDocument);
router.get("/help",adminController.help);

router.get("/adminDashboard",adminController.isLoggedIn,adminController.adminDashboard);
router.get("/addAdmin", adminController.addAdmin)
router.get("/updateAdmin",adminController.getupdateAdmin)
router.post("/api/addAdmin",adminController.upload,adminController.createAdminDocument)
router.get("/api/admins",adminController.listAdmins)
router.get('/logout',adminController.logout)
router.put("/api/admins/:id",adminController.upload,adminController.updateAdminDocument)
router.delete("/api/admins/:id",adminController.deleteAdminDocument)


router.get("/employeeDashboard", employeeController.employeeDashboard);
router.get("/addEmployee", employeeController.addEmployee);
router.post("/api/addEmployee",employeeController.upload,employeeController.createEmployeeDocument);
router.get("/updateEmployee", employeeController.getupdateEmployee);
router.get("/api/employees",employeeController.listEmployees)
router.put('/api/employees/:id',employeeController.upload,employeeController.updateEmployeeDocument)
router.delete("/api/employees/:id",employeeController.deleteEmployeeDocument)



export default router;