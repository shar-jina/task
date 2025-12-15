import React, { useEffect } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { Col, Row,  } from 'react-bootstrap'
import { addblogAPI, getblogAPI } from '../Server/Allserver';





function Blog() {
        const [addblogs,setaddblogs]=useState({title:"",description:"",imgurl:""})
        const [getblogs,setgetblogs]=useState([])

    const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  useEffect(() => {
   getdetails()
  }, [])
  
  const adddetails=async()=>{
    const{title,description,imgurl}=addblogs
    console.log(title,description,imgurl);
    
    if(title && description && imgurl ){
        try{
            const result=await addblogAPI(addblogs)
            if(result.status==200){
                
                handleClose()
            }
            else{
              alert("student already registered")
            }
          

        }
        catch(err){
            console.log(err);
            

        }
    }
  }
    const getdetails=async()=>{
    try{
        const result=await getblogAPI()
        console.log(result);
          if(result.status==200){
                setgetblogs(result.data)


            }

        

    }
      catch(err){
            console.log(err);
            

        }
    

  }
  return (
    
    <div className='p-5 mt-5  '>
        <div className='d-flex ms-2'>
        <h1 className='text-success'>Add Blog</h1>
        <button onClick={handleShow} className='text-success btn ms-2 fw-5'>+</button>
        </div>
      
          <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title className='text-danger-emphasis'>Blog Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <Row>
                <Col lg={6}>
                <img src="https://thumbs.dreamstime.com/b/blogging-blog-concepts-ideas-worktable-blogging-blog-concepts-ideas-white-worktable-110423482.jpg" alt="" height={'100px'} width={'100px'} />
                </Col>
                 <Col lg={6}>
                 <div className='mt-2'>
                    <input onChange={(e)=>setaddblogs({...addblogs,title:e.target.value})} className='p-2 rounded' type="text" placeholder='Title' />

                 </div>
                 <div className='mt-2'>
                    <input  onChange={(e)=>setaddblogs({...addblogs,description:e.target.value})} className='p-2 rounded' type="text" placeholder='Discription' />

                 </div>
                 <div className='mt-2'>
                    <input  onChange={(e)=>setaddblogs({...addblogs,imgurl:e.target.value})} className='p-2 rounded' type="text" placeholder='img url' />


                 </div>
                 
                </Col>
            </Row>
          
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={adddetails}>Upload</Button>
        </Modal.Footer>
      </Modal>

      <div className='mt-5'>
         <div className='d-flex align-items-center justify-content-center   m-5'>
       { getblogs.length>0?
         
           <table className='table mt-2' >
         <thead>
           <tr>
            <th>si.no</th>
            <th>title</th>
            <th>description</th>
            <th>img</th>
          </tr>
         </thead>
         <tbody>
          
          {  getblogs.map((pro,index)=>(
             <tr>
                <td>{index+1}</td>
                <td>{pro.title}</td>
                <td>{pro.description}</td>
                <td><img src={pro.imgurl} alt=""  height={'100px'} width={'100px'}/></td>


                <td>
                  {/* <button onClick={()=>handledelete(pro._id)} className='btn'><i class="fa-solid fa-trash text-danger"></i></button> */}
                </td>
                <td>
                </td>
              </tr>
          ))
             }
            
          
         </tbody>
        </table>:
        <div>
            <p>no student details uploaded</p>
        </div>
        }

        
       
      <div>
        
      </div>
      
      </div>
        
      </div>
    </div>

    
  )
}

export default Blog