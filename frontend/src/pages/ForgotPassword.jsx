import React, { useState } from 'react'
import Container from '../components/layout/Container'
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import AuthCard from '../components/auth/AuthCard';
import { Link } from 'react-router-dom';
import { valideteForgot } from '../utils/Validators';
const ForgotPassword = () => {

    const [form, setForm] = useState({ email: "" });
    const [Errors, setErrors] = useState({})
    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
    function handleSubmit(e) {
        e.preventDefault();
        const nextErrors = valideteForgot(form);
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;
        console.log("Valid login form:", form);
    }
    return (
        <AuthCard
            title="Why you forgot?"
            subtitle="Now dont forgot"
            footer={
                <>
                    Already have an account?{" "}
                    <Link to="/login" className="font-semibold text-brand-700">
                        Log in
                    </Link>
                </>
            }
        >
            <form action="POST" onSubmit={handleSubmit} noValidate >
                <Input
                    id="email"
                    name="email"
                    type="email"
                    label="Email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    error={Errors.email}
                />
                <Button className='w-full mt-4'>Send Email</Button>
            </form>
        </AuthCard>

    )
}

export default ForgotPassword
