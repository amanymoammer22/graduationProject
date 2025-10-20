import { useFormik } from "formik";
import * as Yup from "yup";
import InputField from "../../components/ui/InputField";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { backendUrlApi } from "../../store";
import { useAuthStore } from "../../store/index"; 
import { flushSync } from "react-dom";

export default function Login() {
    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);

    const handleSubmit = async (values, { setSubmitting }) => {
        const data = { email: values.email, password: values.password };
        try {
            const res = await axios.post(`${backendUrlApi}api/v1/auth/login`, data);
            const { token, data: user } = res.data;
            flushSync(() => {
                login(user, token, values.remember);
            });
            if (user.role === "admin") {
                console.log("adminlogin");
                navigate("/admin");
            } else {
                navigate("/");
            }
             console.log("Current User:", user.role);
            toast.success("Logged In Successfully..!", { duration: 1200, position: "top-center" });
        } catch (err) {
            toast.error(err.response?.data?.message || "Login failed", {
                duration: 2000,
                position: "top-center",
            });
        } finally {
            setSubmitting(false);
        }
    };

    const formik = useFormik({
        initialValues: { email: "", password: "", remember: false },
        validationSchema: Yup.object({
            email: Yup.string().email("Invalid email address").required("Required"),
            password: Yup.string().required("Required"),
        }),
        onSubmit: handleSubmit,
    });

    return (
        <div className="font-header flex items-center justify-center min-h-screen bg-[var(--bg-login)] mt-16 p-4">
            <div className="p-6 rounded-4xl shadow-lg w-full max-w-md relative [font-family:var(--header-font)] bg-[url('/imgsAbout/bgLogin.jpg')] bg-cover bg-center">
                <h2 className="text-4xl font-bold mb-4 text-black">Login</h2>

                <form onSubmit={formik.handleSubmit} className="relative z-10">
                    <InputField label="Email" name="email" type="email" placeholder="Enter your email" formik={formik} />
                    <InputField label="Password" name="password" type="password" placeholder="Enter your password" formik={formik} />

                    <div className="flex items-center justify-between mb-4 text-sm">
                        <label className="flex items-center gap-2">
                            <input type="checkbox" name="remember" onChange={formik.handleChange} checked={formik.values.remember} />
                            Remember me
                        </label>
                        <Link to="/ForgetPass" className="text-[var(--MainColor)] font-medium hover:underline">
                            forget password ?
                        </Link>
                    </div>

                    <button
                        type="submit"
                        disabled={formik.isSubmitting}
                        className="w-full text-2xl font-bold bg-[var(--MainColor)] text-white py-2 rounded-3xl hover:bg-red-500 transition disabled:opacity-60 disabled:cursor-not-allowed">
                        {formik.isSubmitting ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p className="text-center text-xl font-light mt-6">
                    Don’t have an account?{" "}
                    <Link to="/SignUp" className="text-red-500 hover:underline">
                        sign up
                    </Link>
                </p>
            </div>
        </div>
    );
}
