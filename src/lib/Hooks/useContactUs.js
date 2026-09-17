import { useState } from 'react';
import { toast } from 'sonner'

import ContactUsSchema from "@/Validators/ContactUS";
import { validate } from "@/Validators";
import { sendContactUsMessage } from '@/services/contactUs.service';

const useContactUs = (initialForm={}) => {
    const [isSubmiting, setIsSubmiting] = useState(false)   

    const [form, setForm] = useState(initialForm); 

    const onchangeHandler = (e) => {
      setForm((prev) => ({
        ...prev,
        [e.target.name]: e.target.value,
      }));
    };  

    const submitHandler = async (e) => {
      e.preventDefault();   

      if (isSubmiting) return;

      const isValid = validate(ContactUsSchema, form)   

      if (!isValid) return;     

      setIsSubmiting(true)  
      
      const response = await sendContactUsMessage(form)

      toast.promise(response, {
        loading: "در حال ارسال پیام",
        success: () => {
          setForm({
            name: "",
            phone: "",
            subject: "",
            content: "",
          })    
          setIsSubmiting(false) 
          return 'پیام شما با موفقیت ارسال شد'
        },
        error: (error) => {
          setIsSubmiting(false)
          return error.response?.data?.message || "ارسال پیام با شکست مواجه شد"
        }
      })
    };

    return {
        form,
        onchangeHandler,
        submitHandler,
        isSubmiting
    }
}

export default useContactUs;