
import { useFormik } from "formik";
import * as Yup from "yup";
import InputField from "../../components/ui/InputField";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { backendUrlApi, useAuthStore } from "../../store";


export default function SignUp() {
    const navigate = useNavigate();
     const login = useAuthStore((state) => state.login);

    const formik = useFormik({
        initialValues: {
            firstName: "",
            secondName: "",
            email: "",
            password: "",
            passwordConfirm: "",
            remember: true, 
        },
        validationSchema: Yup.object({
            firstName: Yup.string().required("Required"),
            secondName: Yup.string().required("Required"),
            email: Yup.string().email("Invalid email address").required("Required"),
            password: Yup.string().min(8, "At least 8 chars").required("Required"),
            passwordConfirm: Yup.string()
                .oneOf([Yup.ref("password"), null], "Passwords must match")
                .required("Required"),
        }),

        onSubmit: async (values, { setSubmitting }) => {
            try {
                const payload = {
                    firstName: values.firstName,
                    secondName: values.secondName,
                    email: values.email,
                    password: values.password,
                    passwordConfirm: values.passwordConfirm,
                };

                const res = await axios.post(`${backendUrlApi}api/v1/auth/signup`, payload);
                const { token, data: user } = res.data;
                localStorage.setItem("token", res.data.token);

                login(user, token, values.remember);


                toast.success("Signup successful 🎉", { duration: 1200, position: "top-center" });
                navigate("/");    
            } catch (error) {
                toast.error(error.response?.data?.message || "Signup failed. Try again.", {
                    duration: 2000,
                    position: "top-center",
                });
            } finally {
                setSubmitting(false);
            }
        },
    });

    return (
        <div className="font-header flex items-center justify-center min-h-screen bg-[var(--bg-login)] mt-20 py-10 p-4">
            <div className="p-6 rounded-4xl shadow-lg w-full max-w-md relative [font-family:var(--header-font)] bg-[url('/imgsAbout/bgLogin.jpg')] bg-cover bg-center">
                <h2 className="text-4xl font-bold mb-4 text-black">sign up</h2>

                <form onSubmit={formik.handleSubmit} className="relative z-10">
                    <InputField label="First Name" name="firstName" type="text" placeholder="Enter your firstname" formik={formik} />
                    <InputField label="Seconed Name" name="secondName" type="text" placeholder="Enter your seconed name" formik={formik} />
                    <InputField label="Email" name="email" type="email" placeholder="Enter your email" formik={formik} />
                    <InputField label="Password" name="password" type="password" placeholder="Enter your password" formik={formik} />
                    <InputField label="Confirm Password" name="passwordConfirm" type="password" placeholder="Enter your confirm password" formik={formik} />
                    <label className="flex items-center gap-2 mb-4 text-sm">
                        <input type="checkbox" name="remember" onChange={formik.handleChange} checked={formik.values.remember} />
                        Remember me
                    </label>

                    <button
                        type="submit"
                        disabled={formik.isSubmitting}
                        className="w-full text-2xl font-bold bg-[var(--MainColor)] text-white py-2 rounded-3xl hover:bg-red-500 transition disabled:opacity-60 disabled:cursor-not-allowed">
                        {formik.isSubmitting ? "Signing up..." : "sign up"}
                    </button>
                </form>
            </div>
        </div>
    );
}
