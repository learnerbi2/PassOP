import React, { useEffect } from 'react'
import { useRef,useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { v4 as uuidv4 } from 'uuid';

function Manager() {

  const ref = useRef(null);
    const notify = () => toast("Wow so easy!");
  // const span = document.querySelector("span i");
  const [form, setForm] = useState({
    site: "",
    username: "",
    password: ""
  })
  const [passwordArray, setPasswordArray] = useState([])
  
  //get passwords from mongo database
  const getpasswords=async()=>{
try{
let req = await fetch("http://localhost:3000");
console.log(req)
let passwords = await req.json();
// console.log(passwords);
setPasswordArray(passwords);
}catch(err){
  console.log(err);
}
  }



useEffect(()=>{
  //fetch passwords from mongo database
  getpasswords();
  //local storage code
  // let passwords = localStorage.getItem("passwords");
  // // let passwordArray;
  // if(passwords){
  //   setPasswordArray(JSON.parse(passwords));
  // }else{
  //   setPasswordArray([]);
  // }
},[])

//save password function
const savePassword = async()=>{

 //if any such id exist in the db, delete it first
 await fetch("http://localhost:3000/",{
    method:"DELETE",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({id:form.id})
  });



  setPasswordArray([...passwordArray, {...form,id:uuidv4()}]);
  await fetch("http://localhost:3000/",{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({...form,id:uuidv4()})
  });
  localStorage.setItem("passwords", JSON.stringify([...passwordArray, {...form,id:uuidv4()}]));
  console.log(passwordArray);
  setForm({
    site:"",
    username:"",
    password:""
  })
   toast.success("password saved successfully! ✅", {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                theme: "dark",
              });
}
//delete password function
const deletePassword = async(id)=>{
  let c = confirm("Are you sure you want to delete this password?");
  if(!c) return;
  console.log("delete",id);
  setPasswordArray(passwordArray.filter(item=>item.id!==id))
  // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item=>item.id!==id)));
  let res =await fetch("http://localhost:3000/",{
    method:"DELETE",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({...form,id})
  });
  toast.success("password deleted successfully! ✅", {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                theme: "dark",
              });
}

// edit password function
const editPassword = (id)=>{
  console.log("edit",id);
  //put in form to edit
  setForm({...passwordArray.filter(item=>item.id===id)[0],id:id})
  // delete from array
  setPasswordArray(passwordArray.filter(item=>item.id!==id))
}

 //handle change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

// copy to clipboard function
const copyText = (text)=>{
  navigator.clipboard.writeText(text).then(()=>{
    //  form.current.reset(); // Reset form fields after sending
              toast.success("Copied to clipboard! ✅", {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                theme: "light",
              });
    // alert("Copied to clipboard: "+text);
  }).catch(err=>{
    console.log(err);
  })
}



  const showPassword = () => {
    console.log("clicked");
    // console.log(ref.current.src)
    alert("show the password");
  }
  return (
    <>
      {/* background */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>

      {/* card */}
      <div className='flex flex-col items-center'>
      <div className='bg-slate-50 mycontainer rounded-lg shadow-lg relative z-10 flex flex-col items-center p-4 space-y-4 m-4 sm:mycontainer'>
        <h1 className='text-4xl font-bold text-center m-4'>
          <span className='text-green-500'>&lt;</span>
          Pass
          <span className='text-green-500'>OP/&gt;</span>
        </h1>
        <p className='text-center mb-4 text-green-900 font-semibold text-xs'>Your own Password Manager</p>
        <input value={form.site} onChange={handleChange} placeholder="Enter Website URL" name="site" type="text" className='border-2 rounded-full border-green-500 shadow-2xl w-full p-4 py-1' />
        <div className=' flex p-4 justify-between md:space-x-6 w-full'>
          <input value={form.username} onChange={handleChange} placeholder='Enter Username' name="username" type="text" className='border-2 rounded-full border-green-500 shadow-2xl w-full p-4 py-1' />
          <input type="password" value={form.password} onChange={handleChange} placeholder="Enter Password" name="password" className='border-2 rounded-full border-green-500 shadow-2xl w-1/3 p-4 py-1 ' />
        </div>
        <button onClick={savePassword} className='flex bg-green-500 gap-2 text-white rounded-full px-5 py-3 font-bold text-xl hover:bg-green-600 transition-all duration-200 transform hover:scale-105 cursor-pointer'>
          <lord-icon
            src="https://cdn.lordicon.com/efxgwrkc.json"
            trigger="hover"
          // style="width:250px;height:250px"
          >
          </lord-icon> Add Password</button>
      </div>
      {/* your password section */}
      <div className='bg-slate-50 mycontainer rounded-lg shadow-lg relative z-10 flex flex-col items-center p-4 space-y-4 m-4 passwords'>
        <h2 className='text-2xl font-bold text-center m-4 text-green-700'>Saved Passwords</h2>
       {passwordArray.length===0 && <p className='text-center text-green-900 font-semibold text-xs'>No passwords saved yet. Add a password to get started!</p>}
       {passwordArray.length!=0 && (<table className="table-auto w-full rounded-xl overflow-hidden">
       <thead className='bg-green-800 text-white mb-10'>
            <tr>
              <th className='py-2'>Site</th>
              <th className='py-2'>Username</th>
              <th className='py-2'>Password</th>
              <th className='py-2'>Actions</th>
            </tr>
          </thead>
          <tbody className='bg-green-100'>
            {passwordArray.map((item,index)=> <tr key={index}>
              <td className='py-2 text-center w-32'>
                <div className='flex justify-center items-center'>
                <a href={item.site} target='_blank'>{item.site}</a>
                <div className='cursor-pointer' onClick={() => {copyText(item.site)}}>
                  <i className="fa-solid fa-copy"></i>
                </div>
                </div>
              </td>
              <td className='py-2 text-center w-32'>
                 <div className='flex justify-center items-center'>
                <a href={item.site} target='_blank'>{item.username}</a>
                <div className='cursor-pointer' onClick={() => {copyText(item.username)}}>
                  <i className="fa-solid fa-copy"></i>
                </div>
                </div>
              </td>
              <td className='py-2 text-center w-32'>
                   <div className='flex justify-center items-center'>
                <a href={item.site} target='_blank'>{"*".repeat(item.password.length)}</a>
                <div className='cursor-pointer' onClick={() => {copyText(item.password)}}>
                  <i className="fa-solid fa-copy"></i>
                </div>
                </div>
              </td>     
              <td className='py-2 text-center w-32'>
                <div className='flex justify-center items-center gap-1'>
                <div className='cursor-pointer' onClick={() => {deletePassword(item.id)}}>
                  <i className="fa-solid fa-trash"></i>
                </div>
                <div className='cursor-pointer' onClick={() => {editPassword(item.id)}}>
                  <i className="fa-solid fa-pen"></i>
                </div>
                </div>
              </td>
            </tr>)}
          </tbody>
        </table>)}
      </div>
    </div>
    <ToastContainer />
    </>
  )
}

export default Manager