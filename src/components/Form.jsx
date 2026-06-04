import { useState ,React} from "react"

const Form = () =>  {
    const [formData,setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    gender: "",
    course: "",
    skills: []

    })
    const [FormErr,setFormErr] = useState(
        {
            name:false,
            email:false,
            phone:false,
            password:false,
            confirmPassword:false,
            gender:false,
            course:false,
            skills:false


        }
    )

    const handleChange = (e)=>{

        setFormData((prev)=>({
        ...prev,
        [e.target.name]: e.target.value

    }))

    }

    const onHandleSubmit = (e) =>{
        e.preventDefault()

        let next = true
        let err = {
    name:false,
    email:false,
    phone:false,
    password:false,
    confirmPassword:false,
    gender:false,
    course:false,
    skills:false
   }

        if(formData.name == ""){
            next = false
            err.name = true
        }

        if(formData.email == "" || !/^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/.test(formData.email)){
            next = false
            err.email = true
        }

        if(formData.phone == ""){
            
            next = false
            err.phone = true
        }
        if(formData.password == ""){
            
            next = false
            err.password = true
        }
        if(formData.confirmPassword === "" || formData.password !== formData.confirmPassword){
    err.confirmPassword = true
    next = false
}
        if(formData.gender == ""){
            
            next = false
            err.gender = true
        }
         if(formData.course == ""){
            
            next = false
            err.course = true
        }
        if(formData.skills == ""){
            
            next = false
            err.skills = true
        }
        
        setFormErr(err)
        if(next == true){
            alert("form submitted successfully ✅")

        }
    }

    let onHandleBlur = (e) => {
        let {name} = e.target
        let err = formData[name] ==""
         


        if(name == "name" && formData.name == ""){
            err = true
        }
        else if (name == "email" && formData.email == ""){
            err = true
        }
        else if ( name == "phone" && formData.phone == ""){
            err = true
        }
         else if ( name == "password" && formData.password == ""){
            err = true
        }
         else if ( name == "confirmPassword" && formData.confirmPassword == ""){
            err = true
        }
         else if ( name == "gender" && formData.gender == ""){
            err = true
        }
         else if ( name == "course" && formData.course == ""){
            err = true
        }
         else if ( name == "skills" && formData.skills == ""){
            err = true
        }
        setFormErr(prev => ({
            ...prev,
            [name]: err
        }))

    }
    

return(
    
    <>
    <div className="container">
    <h1>SOFTRONIICS</h1>
    <div className="form">
    <form action="" onSubmit={onHandleSubmit}>
        <div >
            <div className="input-group">
      <label htmlFor="name">Name</label>
    <input type="text" id='name' name="name" placeholder="enter your name" onChange={handleChange} onBlur={onHandleBlur} />
   
     <p className="error">{FormErr.name  && "please fill name"}</p>
     </div>

      <div className="input-group">
    <label htmlFor="email">Email</label>
    <input type="email" id='email'  name="email" placeholder="enter your email" onChange={handleChange} onBlur={onHandleBlur} />
    
    <p className="error"> {FormErr.email  && "please enter valid email"}</p>
    </div>
    
     <div className="input-group">
    <label htmlFor="phone">Phone</label>
    <input type="phone" id='phone'   name="phone" placeholder="enter your phone number" onChange={handleChange} onBlur={onHandleBlur}/>
  
     <p className="error">{FormErr.phone  && "please fill phone"}</p>
      </div>
      <div className="input-group">
    <label htmlFor="password">Password</label>
    <input type="password" id='password'   name="password" placeholder="enter a password" onChange={handleChange} onBlur={onHandleBlur}/>
  
     <p className="error">{FormErr.password  && "please fill password"}</p>
      </div>
       <div className="input-group">
    <label htmlFor="confirmPassword">Confirm Password</label>
    <input type="password" id='confirmPassword'   name="confirmPassword" placeholder="enter password again" onChange={handleChange} onBlur={onHandleBlur}/>
  
     <p className="error">{FormErr.confirmPassword  && "enter same password again"}</p>
      </div>
      <div>
          <label>
            <input type="radio" name="gender" value="Male" onChange={handleChange}/> Male
          </label>
          <label>
            <input type="radio" name="gender" value="Female" onChange={handleChange}/> Female
          </label>
        </div>
             <p className="error">{FormErr.gender && "please select gender"}</p>

        <select name="course" onChange={handleChange}>
          <option value="">Select Course</option>
          <option value="React">React</option>
          <option value="Python">Python</option>
          <option value="ux">UI/UX</option>
        </select>
        <p className="error">{FormErr.course && "please select course"}</p>

        <div>
          <label>
            <input type="checkbox" value="HTML" onChange={handleChange}/> HTML
          </label>
          <label>
            <input type="checkbox" value="CSS" onChange={handleChange}/> CSS
          </label>
          <label>
            <input type="checkbox" value="JavaScript" onChange={handleChange}/> JavaScript
          </label>
        </div>
        <p className="error">{FormErr.skills && "please fill skills"}</p>




    </div>
    <button type="submit" className="btn">submit</button>
    </form>
    </div>
    </div>
   
    </>

)
}

export default Form