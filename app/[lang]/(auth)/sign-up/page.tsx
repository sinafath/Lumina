import Link from "next/link";
import {
    FieldGroup,
    FooterLink,
    FooterText,
    FormCard,
    FormTitle,
    RememberRow,
    SocialRow,
} from "@/ui/styles/Auth/login";
import Input from "@/ui/components/Input/Input";
import PasswordInput from "@/ui/features/Inputs/PasswordInput";
import { getCurrentDictionary, getDictionary, hasLocale } from "@/ui/lib/i18n/dictionaries";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Checkbox from "@/ui/components/Checkbox/Checkbox";
import { TransparentButton } from "@/ui/components/Buttons";
import { PhoneIcon } from "@/ui/components/Icons";
import GoogleButton from "@/ui/components/Buttons/GoogleButton";
import SignUpForm from "@/ui/features/Forms/SignUpForm";

export async function generateMetadata({ params }: PageProps<"/[lang]/sign-up">): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();
    const { metadata: { pages: { signUp } } } = await getDictionary(lang);
    return signUp;
}

async function SignupPage() {
    const { dictionary:
        { auth:
            {
                 login:
                { email, password,
                    google, phoneNumber },
                signUp: { title, confirmPassword } }, 
                checkout: { firstName, lastName } },

    }
        = await getCurrentDictionary();
    return (
        <FormCard>
            <SignUpForm>
                <FormTitle>{title}</FormTitle>
                <FieldGroup>
                    <div className="flex gap-2 w-full flex-col sm:flex-row">
                        <Input name="firstName" placeholder={firstName} aria-label={"First Name"} required />
                        <Input name="lastName" placeholder={lastName} aria-label={"Last Name"} required />
                    </div>
                    <Input name="email" type="email" placeholder={email} aria-label={email} required />
                    <div className="flex gap-2 w-full  flex-col sm:flex-row">
                        <PasswordInput name="password" placeholder={password} aria-label={password} required />
                        <PasswordInput name="confirmPassword" placeholder={confirmPassword} required />
                    </div>

                </FieldGroup>
                <RememberRow>
                    <Checkbox label={"I agree to the Terms of Service and Privacy Policy"} />
                </RememberRow>
            </SignUpForm>
            <SocialRow>
                <GoogleButton label={google} />
                <TransparentButton className="gap-2">
                    <PhoneIcon className="text-2xl" />
                    {phoneNumber}
                </TransparentButton>
            </SocialRow>
            <FooterText>
                Already have an account?
                <Link href={`/login`}>
                    <FooterLink>Sign in</FooterLink>
                </Link>
            </FooterText>
        </FormCard>
    );
}

export default SignupPage;
