import Link from "next/link";
import {
    FieldGroup,
    FooterLink,
    FooterText,
    FormCard,
    FormTitle,
    RememberRow,
    SocialRow,
} from "@/ui/styles/auth/login";
import  Input  from "@/ui/components/Input/Input";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import Checkbox from "@/ui/components/Checkbox/Checkbox";
import { TransparentButton } from "@/ui/components/Buttons";
import { GoogleIcon, PhoneIcon } from "@/ui/components/Icons";
import SignUpForm from "@/ui/features/Forms/FormComponents/SignUpForm";

async function SignupPage() {
    const { locale, dictionary:
        { auth:
            { login:
                { email, password,
                    google, phoneNumber },
                signUp: { title } } } }
        = await getCurrentDictionary();
    return (
        <FormCard>
            <SignUpForm>
                <FormTitle>{title}</FormTitle>
                <FieldGroup>
                    <div className="flex gap-2 w-full flex-col sm:flex-row">
                        <Input name="firstName" placeholder={"First Name"} aria-label={"First Name"} required />
                        <Input name="lastName" placeholder={"Last Name"} aria-label={"Last Name"} required />
                    </div>
                    <Input name="email" type="email" placeholder={email} aria-label={email} required />
                    <div className="flex gap-2 w-full  flex-col sm:flex-row">
                        <Input name="password" type="password" placeholder={password} aria-label={password} required />
                        <Input name="confirmPassword" type="password" placeholder={"Confirm Password"} aria-label={"Confirm Password"} required />
                    </div>

                </FieldGroup>
                <RememberRow>
                    <Checkbox label={"I agree to the Terms of Service and Privacy Policy"} />
                </RememberRow>
            </SignUpForm>
            <SocialRow>
                <TransparentButton className="gap-2">
                    <GoogleIcon className="text-2xl" />
                    {google}
                </TransparentButton>
                <TransparentButton className="gap-2">
                    <PhoneIcon className="text-2xl" />
                    {phoneNumber}
                </TransparentButton>
            </SocialRow>
            <FooterText>
                Already have an account?
                <Link href={`/${locale}/login`}>
                    <FooterLink>Sign in</FooterLink>
                </Link>
            </FooterText>
        </FormCard>
    );
}

export default SignupPage;
