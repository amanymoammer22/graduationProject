 import { Formik, Form, Field, useFormik } from "formik";
 import * as Yup from "yup"; 
import InputField from "../../../components/ui/InputField";
import { useLocation, useNavigate } from "react-router-dom";
import { backendUrlApi } from "../../../store";
import axios from "axios";
import toast from "react-hot-toast";
import useAuth from "../../../Auth/useAuth";
export default function PasswordReset() {
 
    const navigate = useNavigate();
    const { login } = useAuth();
     const location = useLocation();
    const email = location.state?.email || "";

    const handleSubmit = async (values, { setSubmitting }) => {
        const data = {
            email,
            newPassword: values.newPassword,
            passwordConfirm: values.passwordConfirm,
        };
        
        try {
            console.log("Sending reset data:", data);
            const res = await axios.post(`${backendUrlApi}api/v1/auth/resetPassword`, data);
            const { token } = res.data;

            login(token, { email }, true); //

            toast.success("Reset Passwordsuccessfully!", { duration: 1200, position: "top-center" });
            navigate("/");
        } catch (err) {
            toast.error(err.response?.data?.message || "Something went wrong", {
                duration: 2000,
                position: "top-center",
            });
        } finally {
            setSubmitting(false);
        }
    };

 const formik = useFormik({
     initialValues: {
         newPassword: "",
         passwordConfirm: "",
     },
     validationSchema: Yup.object({
         newPassword: Yup.string().required("Required"),
         passwordConfirm: Yup.string()
             .oneOf([Yup.ref("passwordConfirm"), null], "Passwords must match")
             .required("Required"),
     }),
     onSubmit: handleSubmit,
 }); ;
 
   return (
       <div className="font-header flex items-center justify-center min-h-screen bg-[var(--bg-login)]">
           <div
               className=" p-6 rounded-4xl shadow-lg w-full max-w-md relative [font-family:var(--header-font)] 
             bg-[url('/imgsAbout/bgLogin.jpg')] bg-cover bg-center">
               <h2 className="text-3xl font-bold mb-4 text-black">reset password</h2>

               <form onSubmit={formik.handleSubmit} className="relative z-10">
                   {/*new password */}
                   <InputField label="new Password" name="newPassword" type="password" placeholder="Enter new password" formik={formik} />

                   {/* confirm new password */}
                   <InputField label="Confirm new Password" name="passwordConfirm" type="password" placeholder=" confirm new password" formik={formik} />

                   <button type="submit" className="w-full text-2xl font-bold bg-[var(--MainColor)] text-white py-2 rounded-3xl hover:bg-red-500 transition">
                       reset password
                   </button>
               </form>
           </div>
       </div>
   );
 }