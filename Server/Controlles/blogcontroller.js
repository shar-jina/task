const blogs=require('../Model/blogmodel')

exports.addblogcontroller=async(req,res)=>{
    console.log("inside projectcontroller");
    const userid=req.userid
    console.log(userid);
    
    const {title,description,imgurl}=req.body
    try{
       
        const newblogs=new blogs({title,description,imgurl})
        await newblogs.save()
        res.status(200).json(newblogs)

    
    }
    catch(err){
         res.status(401).json(err)
        

    }
}
 exports.getallblogcontroller=async(req,res)=>{
    console.log("inside getallblogcontroller");
   
    try{
       
        const allblogs=await blogs.find()
        res.status(200).json(allblogs)

    }
    catch(err){
        res.status(401).json(err)

    }
}

exports.updateblogcontroller=async(req,res)=>{
    console.log("inside updateprojectcontroller");
    const{pid}=req.params//to get the id of the user project
    const{title,description,imgurl}=req.body
    try{
        const updateblogs=await blogs.findByIdAndUpdate({_id:pid},{title,description,imgurl},{new:true})
        res.status(200).json(updateblogs)

    }
    catch(err){
        res.status(401).json(err)

    }
}

exports.deleteblogcontroller=async(req,res)=>{
    console.log("inside updatprojectcontroller");
    const{pid}=req.params
    
    try{
        const deleteblog=await blogs.findByIdAndDelete({_id:pid})
        res.status(200).json(deleteblog)
    }
     catch(err){
        res.status(401).json(err)

    }



    
}