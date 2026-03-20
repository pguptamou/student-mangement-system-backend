const express= require("express")
const mongoose= require("mongoose");

const app= express()
app.set("view engine", "ejs")
const cors= require("cors");
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// app.get("/addstudentform", function(req, res){
//     console.log("hi");
//     return res.render("addStudentForm.ejs")
// })
// mongoose.connect("mongodb://localhost:27017/studentdbs").then(function(output){
//     console.log("mongodb connected")
// }).catch(function(error){
//     console.log(error);
// })
mongoose.connect("mongodb+srv://pguptamou:1981pkg@cluster0.achn3tk.mongodb.net/studentdbs").then(function(output){
    console.log("mongodb connected")
}).catch(function(error){
    console.log(error);
})

 const studentSchema= new mongoose.Schema({
    rollNo:{
        type:Number,
        required:true,
        unique:true,
    },
    name:{
        type:String,
        required:true,
        minlength:3,
        maxlength:50,
    },
    city:{
        type:String,
        required:true,
        minlength:3,
        maxlength:50
    },
    age:{
        type:Number,
        required:true,
    }
 })
const studentModel= mongoose.model("students", studentSchema);
// console.log(studentModel);
app.post("/collect",  function(req, res){
    // console.log("hi");
    console.log(req.body);
let myrollNo= parseInt(req.body.rollNo);
let myName= req.body.name;
let myCity= req.body.city;
let myAge= parseInt(req.body.age);

let studentData= new studentModel({
    rollNo:myrollNo,
    name:myName,
    age:myAge,
    city:myCity,
})
 studentData.save().then(function(output){
    console.log(output)
    res.status(200).send("data inserted");
 }).catch(function(error){
    res.status(400).send("data is not inserted");
    console.log(error);
 })})
 
 


app.get("/read/data/:id",  async function(req, res){
    let id= req.params.id
    // console.log(id);
    let studentData= await studentModel.find({rollNo:id})
    console.log(studentData);
    res.send(studentData);
})
app.get("/read", async function(req, res){
    let readStudentData= await studentModel.find()
    // console.log(readStudentData);
    res.send(readStudentData);
})

app.delete("/delete/data/:id", async function(req, res){
    // console.log(req.params);
    let id= req.params.id;
    let deletedStudent= await studentModel.deleteOne({rollNo:id});
    // console.log(deletedStudent);
    if(deletedStudent.deletedCount==1){
        res.send("student deleted");
    }
   
})
app.put("/update/data/:id", async function(req, res){
    console.log(req.params.id);
    console.log(req.body)
    let updatedStudent=await studentModel.updateOne({
        // rollNo:req.body.rollNo,
        name:req.body.name,
        city:req.body.city,
        age:req.body.age


    })
    if(updatedStudent.acknowledged==true){
        res.send("student updated")
    }
    console.log(updatedStudent);
})
app.listen(9000, function(){
    console.log("server is runnin at port 9000")
})

