import { Formik, Form, Field, useFormik } from "formik";
import * as Yup from "yup"; 
import InputField from "../../../components/ui/InputField";
import axios from "axios";
import { backendUrlApi } from "../../../store";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function ForgetPass() {
 const navigate = useNavigate();
   const handleSubmit = async (values, { setSubmitting }) => {
       const data = { email: values.email };
       try {
         const res = await axios.post(`${backendUrlApi}api/v1/auth/forgotPassword`, data);
         console.log(res.data);
         toast.success("Reset code sent to your email!", { duration: 1200, position: "top-center" });
         localStorage.setItem("resetEmail", values.email);
         console.log(localStorage.getItem("resetEmail"));
         navigate("/CodeVerify", { state: { email: values.email } });
         
       }
       catch (err) {
             toast.error(err.response?.data?.message || "Something went wrong",{
               duration: 2000,
               position: "top-center",
           });
       } finally {
           setSubmitting(false);
       }
   };



const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("Required"),
    }),
    onSubmit: handleSubmit
  }) ;

  return (
      <div className="font-header flex items-center justify-center min-h-screen bg-[var(--bg-login)] p-4 mt-14">
          <div
              className=" p-6 rounded-4xl shadow-lg w-full max-w-md  h-[400px] relative [font-family:var(--header-font)] 
            bg-[url('/imgsAbout/bgLogin.jpg')] bg-cover bg-center">
              <h2 className="text-3xl font-bold mb-5 text-black">forget password</h2>

              <form onSubmit={formik.handleSubmit} className="relative z-10 ">
                  <InputField label="enter your login email" name="email" type="email" placeholder="enter your email" formik={formik} />

                  {/* Login Button */}
                  <button type="submit" className="w-full text-2xl font-bold bg-[var(--MainColor)] text-white py-2 rounded-3xl hover:bg-red-500 transition">
                      send code
                  </button>
              </form>
          </div>
      </div>
  );
}