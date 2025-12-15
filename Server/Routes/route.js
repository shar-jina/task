const express=require('express')
const usercontroller=require('../Controlles/usercontrolls')
const blogcontroller=require('../Controlles/blogcontroller')

const router=express.Router()
router.post('/register',usercontroller.registercontroller)
router.post('/login',usercontroller.logincontroller)
router.post('/add',blogcontroller.addblogcontroller)
router.get('/get',blogcontroller.getallblogcontroller)
router.put('/update/:pid',blogcontroller.updateblogcontroller)
router.delete('/delete/:pid',blogcontroller.deleteblogcontroller)









module.exports=router