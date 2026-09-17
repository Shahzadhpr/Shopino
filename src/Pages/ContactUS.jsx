import { useState } from "react";
import { Link } from "react-router";
import { toast } from 'sonner'

import axios from "axios";

import SectionTitle from "@/Components/Common/SectionTitle";
import InputField from "@/Components/Templates/ContactUS/InputField";
import ContactUsSchema from "@/Validators/ContactUS";
import { validate } from "@/Validators";

const ContactUSPage = () => {

  const [isSubmiting, setIsSubmiting] = useState(false)

  const [form, setForm] = useState({
    name: "",
    phone: "",
    subject: "",
    content: "",
  });

  const onchangeHandler = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const submitHandler = (e) => {
    e.preventDefault();

    const isValid = validate(ContactUsSchema, form)

    if (!isValid) return; 

    setIsSubmiting(true)

    const response = axios.post(
      "https://shopino.iran.liara.run/v1/contact-us",
      form
    );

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

  return (
    <main className="container my-25 md:my-25" id="contact-us">
      <SectionTitle
        text="با ما تماس بگیرید"
        description="از طریق فرم زیر با ما تماس بگیرید و تیم فنی شاپینو در اسرع وقت به راهنمایی شما پاسخ خواهند داد."
      />

      <div
        id="contact-area"
        className="mt-6 grid grid-cols-1 gap-5 rounded-3xl border border-neutral-300 p-3 md:mt-10 md:gap-10 md:p-5 lg:grid-cols-2"
      >
        <div className="w-full">
          <p className="mb-6 text-sm text-neutral-600 md:mb-10">
            کاربر محترم، برای پاسخگویی بهتر لطفا تمامی فیلدهای زیر را تکمیل
            کنید.
          </p>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 **:w-full">
            <InputField
              placeholder="مثال: شهزاد حسن‌پور"
              label="نام و نام خانوادگی"
              value={form.name}
              fullWidth
              onChange={onchangeHandler}
              name="name"
            />

            <InputField
              placeholder="مثال: 09112874119"
              label="شماره موبایل"
              fullWidth
              value={form.phone}
              onChange={onchangeHandler}
              name="phone"
            />

            <InputField
              type="text"
              placeholder="مثال: مرجوع کردن محصول"
              fullWidth
              label="موضوع شما"
              value={form.subject}
              onChange={onchangeHandler}
              name="subject"
            />

            <div className="col-span-2">
              <label
                htmlFor="contact-message"
                className="text-xs select-none text-neutral-500"
              >
                محتوا:
              </label>

              <textarea
                id="contact-message"
                name="content"
                value={form.content}
                onChange={onchangeHandler}
                className="mt-2.5 min-h-[140px] w-full rounded-md border border-neutral-200 px-4 py-4 text-sm ring-offset-2 duration-150 focus-within:ring-4 focus-within:outline-none focus-within:ring-sky-400/40"
                placeholder="مثال: قصد مرجوعی محصول با شناسه #124214 را دارم"
              />
            </div>
          </div>

          <div className="mt-8 flex items-center justify-end gap-3 text-sm md:mt-10">
            <Link
              to="/"
              className="cursor-pointer px-4 text-red-600 underline"
            >
              انصراف
            </Link>

            <button
              onClick={submitHandler}
              type="button"
              className={`max-w-max cursor-pointer rounded-md bg-linear-to-t from-blue-600 to-blue-400 px-4 py-2.5 text-white duration-150 hover:opacity-90 focus-within:ring-4 focus-within:ring-sky-300/50 focus-within:ring-offset-2 ${isSubmiting ? 'opacity-55 cursor-not-allowed' : null}`}
              disabled={isSubmiting}
            >
              {isSubmiting ? 'درحال ارسال...' : 'ثبت و ارسال'}
            </button>
          </div>
        </div>

        <div className="w-full">
          <img
            className="w-full scale-80 object-cover"
            src="/assets/static/contact-us.png"
            alt="تماس با ما"
          />
        </div>
      </div>

      <div className="my-10 space-y-10">
        <SectionTitle
          text="مراجعه حضوری"
          description="شما می‌توانید به صورت حضوری به یکی از دفاتر رسمی شاپینو مراجعه کنید و با همکاران ما در ارتباط باشید."
        />

        {/* <Maps /> */}
      </div>
    </main>
  );
};

export default ContactUSPage;