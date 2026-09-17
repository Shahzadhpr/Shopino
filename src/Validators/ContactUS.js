import {z} from 'zod';

const ContactUsSchema = z.object({
    name: z
        .string()
        .trim()
        .min(3, {message: 'نام و نام‌خانوادگی باید حداقل 3 کاراکتر باشد'})
        .max(40, {message: 'نام و نام‌خانوادگی نباید بیشتر از 50 کاراکتر باشد'}),

    phone: z
        .string()
        .trim()
        .regex(/^[0-9]{10,11}$/, {message: 'شماره موبایل صحیح نمی‌باشد'}),
    
    subject: z
        .string()
        .trim()
        .min(3, {message: 'موضوع پیام باید حداقل 3 کاراکتر باشد'})
        .max(60, {message: 'موضوع پیام نباید بیشتر از 60 کاراکتر باشد'}),

    content: z
        .string()
        .trim()
        .min(10, {message: 'محتوا پیام باید حداقل 10 کاراکتر باشد'})
        .max(1000, {message: 'محتوا پیام نباید بیشتر از 1000 کاراکتر باشد'}),
})

export default ContactUsSchema;