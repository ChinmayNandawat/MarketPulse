'use client'
//Using React Hook Form here and also in sign in
import {useForm} from "react-hook-form";
import {Button} from "@/components/ui/button";
import InputField from "@/components/forms/InputField";
import SelectField from "@/components/forms/SelectField";
import {INVESTMENT_GOALS, PREFERRED_INDUSTRIES, RISK_TOLERANCE_OPTIONS} from "@/lib/constants";
import FooterLink from "@/components/forms/FooterLink";
import {signUpWithEmail} from "@/lib/actions/auth.action";
import {useRouter} from "next/navigation";
import {toast} from "sonner";

const SignUp = () => {
    const router = useRouter();
    const {
        register,
        handleSubmit,
        control,
        formState: { errors, isSubmitting },
    } = useForm<SignUpFormData>({
        defaultValues: {
            fullName: '',
            email: '',
            password: '',
            country: 'India',
            investmentGoals: 'Growth',
            riskTolerance: 'Medium',
            preferredIndustry: 'Technology'
        },
        mode: 'onBlur'
    }, );

    const onSubmit = async (data: SignUpFormData) => {
        try {
            const result = await signUpWithEmail(data);
            if(result.success) router.push('/');
        } catch (e) {
            console.error(e);
            toast.error('Sign up failed', {
                description: e instanceof Error ? e.message : 'Failed to create an account.'
            })
        }
    }
    return (
        <div className="flex flex-col justify-center items-center w-full h-full px-4 py-8">
            {/* Consistent Wrapper with Sign In */}
            <div className="w-full max-w-md space-y-8">

                <div className="text-center">
                    <h1 className="form-title text-3xl">Sign Up & Personalize</h1>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                    {/* Account Section */}
                    <div className="space-y-4">
                        <InputField
                            name="fullName"
                            label="Full Name"
                            placeholder="Shin Chan"
                            register={register}
                            error={errors.fullName}
                            validation={{required: 'Full Name is required', minLength: 2}}
                        />
                        <InputField
                            name="email"
                            label="Email"
                            placeholder="shin.chan@gmail.com"
                            register={register}
                            error={errors.email}
                            validation={{ required: 'Email is required', pattern: /^\S+@\S+\.\S+$/, message: 'Enter valid email address'}}
                        />
                        <InputField
                            name="password"
                            label="Password"
                            placeholder="Enter a strong password"
                            type="password"
                            register={register}
                            error={errors.password}
                            validation={{ required: 'Password is required', minLength: 8 }}
                        />
                    </div>

                    <div className="space-y-4">
                        <SelectField
                            name="investmentGoals"
                            label="Investment Goals"
                            placeholder="Select your investment goal"
                            options={INVESTMENT_GOALS}
                            control={control}
                            error={errors.investmentGoals}
                            required
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <SelectField
                                name="riskTolerance"
                                label="Risk Tolerance"
                                placeholder="Select level"
                                options={RISK_TOLERANCE_OPTIONS}
                                control={control}
                                error={errors.riskTolerance}
                                required
                            />
                            <SelectField
                                name="preferredIndustry"
                                label="Preferred Industry"
                                placeholder="Select industry"
                                options={PREFERRED_INDUSTRIES}
                                control={control}
                                error={errors.preferredIndustry}
                                required
                            />
                        </div>
                    </div>

                    <Button type="submit" disabled={isSubmitting} className="yellow-btn w-full !mt-8 text-lg py-6">
                        {isSubmitting ? 'Creating Account...' : 'Start Your Investing Journey'}
                    </Button>

                    <div className="text-center">
                        <FooterLink text={"Already Have an Account?"} linkText={"Sign In"} href={"/sign-in"}/>
                    </div>
                </form>
            </div>
        </div>
    )
}
export default SignUp