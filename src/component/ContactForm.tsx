import { useState, type ChangeEvent, type FormEvent } from "react"

interface Dataform{
    name:string,
    email:string,
}
const ContactForm = () => {
    const [subitForm,setSubmitForm] = useState<Dataform>({
        name:"",
        email:"",
    })
    const handleChange=(e:ChangeEvent<HTMLInputElement>)=>{
        const {name,value} = e.target;
        setSubmitForm((prevForm)=>({...prevForm,[name]:value}))
    };
    const handleSubmit=(e:FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        console.log("Submit Form",subitForm);
    }

  return (
    <form onSubmit={handleSubmit}>
        <div>
            <label>Name:
                <input type="text" name="name" value={subitForm.name} onChange={handleChange}/>
            </label>
        </div>
         <div>
            <label>Email:
                <input type="text" name="email" value={subitForm.email} onChange={handleChange}/>
            </label>
        </div>
        <button type="submit">Submit</button>
    </form>
  )
}

export default ContactForm