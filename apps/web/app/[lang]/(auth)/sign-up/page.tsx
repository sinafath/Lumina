import Link from "next/link";
import {
    FieldGroup,
    FooterLink,
    FooterText,
    FormCard,
    FormTitle,
    RememberRow,
    SocialRow,
} from "@/web/ui/styles/Auth/login";
import Input from "@/ui/components/Input/Input";
import PasswordInput from "@/web/ui/features/Inputs/PasswordInput";
import { getCurrentDictionary, getDictionary, hasLocale } from "@/shared/i18n/dictionaries";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Checkbox from "@/ui/components/Checkbox/Checkbox";
import { TransparentButton } from "@/ui/components/Buttons";
import { PiPhoneThin } from "@/ui/components/Icons";
import GoogleButton from "@/web/ui/features/GoogleButton";
import SignUpForm from "@/web/ui/features/Forms/SignUpForm";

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
                signUp: { title, confirmPassword, agreeToTerms, hasAccount, signIn } },
                common: { firstName, lastName } },

    }
        = await getCurrentDictionary();
    return (
        <FormCard>
            <SignUpForm>
                <FormTitle>{title}</FormTitle>
                <FieldGroup>
                    <div className="flex gap-2 w-full flex-col sm:flex-row">
                        <Input name="firstName" placeholder={firstName} aria-label={firstName} required />
                        <Input name="lastName" placeholder={lastName} aria-label={lastName} required />
                    </div>
                    <Input name="email" type="email" placeholder={email} aria-label={email} required />
                    <div className="flex gap-2 w-full  flex-col sm:flex-row">
                        <PasswordInput name="password" placeholder={password} aria-label={password} required />
                        <PasswordInput name="confirmPassword" placeholder={confirmPassword} required />
                    </div>

                </FieldGroup>
                <RememberRow>
                    <Checkbox label={agreeToTerms} />
                </RememberRow>
            </SignUpForm>
            <SocialRow>
                <GoogleButton label={google} />
                <TransparentButton className="gap-2">
                    <PiPhoneThin className="text-2xl" />
                    {phoneNumber}
                </TransparentButton>
            </SocialRow>
            <FooterText>
                {hasAccount}
                <Link href={`/login`}>
                    <FooterLink>{signIn}</FooterLink>
                </Link>
            </FooterText>
        </FormCard>
    );
}

export default SignupPage;
