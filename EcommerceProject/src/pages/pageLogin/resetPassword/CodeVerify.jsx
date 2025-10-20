import {  useFormik } from "formik";
import * as Yup from "yup";
import InputField from "../../../components/ui/InputField";
import { useLocation, useNavigate } from "react-router-dom";
import { backendUrlApi } from "../../../store";
import axios from "axios";
import toast from "react-hot-toast";

export default function CodeVerify() {
    const navigate = useNavigate();
    const location = useLocation();
    const emailFromPrevPage = location.state?.email || "";
    const handleSubmit = async (values, { setSubmitting }) => {
        const data = {
            email: emailFromPrevPage,
            resetCode: values.code,
        };
        try {
            const res = await axios.post(`${backendUrlApi}api/v1/auth/verifyResetCode`, data);
            console.log(res.data);
            toast.success("Code verified successfully!", { duration: 1200, position: "top-center" });
            navigate("/PasswordReset" , { state: { email: emailFromPrevPage } });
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
            email: "",
            code: "",
        },
        validationSchema: Yup.object({
            email: Yup.string().email("Invalid email address").required("Email is required"),
            code: Yup.string().length(6, "Code must be 6 digits").required("Reset code is required"),
        }),
        onSubmit: handleSubmit,
    });

    return (
        <div className="flex items-center justify-center min-h-screen bg-[var(--bg-login)] font-header">
            <div
                className=" p-6 rounded-4xl shadow-lg w-full max-w-md  h-[400px] relative [font-family:var(--header-font)] 
            bg-[url('/imgsAbout/bgLogin.jpg')] bg-cover bg-center">
                <h2 className="text-3xl font-bold mb-4 text-black">reset password</h2>

                <form onSubmit={formik.handleSubmit} className="relative z-10">
                    <InputField label="enter your login email" name="email" type="email" placeholder="enter your email" formik={formik} />

                    <InputField label="enter the code " name="code" type="text" placeholder="enter code" formik={formik} />

                    <button type="submit" className="w-full text-2xl font-bold bg-[var(--MainColor)] text-white py-2 rounded-3xl hover:bg-red-500 transition">
                        check code
                    </button>
                </form>
            </div>
        </div>
    );
}
