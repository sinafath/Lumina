import Link from "next/link";
import {
    FieldGroup,
    FooterLink,
    FooterText,
    ForgotPassword,
    FormCard,
    FormTitle,
    RememberRow,
    SocialRow,
} from "@/ui/styles/auth/login";
import Input from "@/ui/components/Input/Input";
import PasswordInput from "@/ui/features/Inputs/PasswordInput";
import { getCurrentDictionary, getDictionary, hasLocale } from "@/ui/lib/i18n/dictionaries";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Checkbox from "@/ui/components/Checkbox/Checkbox";
import { TransparentButton } from "@/ui/components/Buttons";
import { PhoneIcon } from "@/ui/components/Icons";
import GoogleButton from "@/ui/components/Buttons/GoogleButton";
import LoginForm from "@/ui/features/Forms/FormComponents/LoginForm";

export async function generateMetadata({ params }: PageProps<"/[lang]/login">): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();
    const { metadata: { pages: { login } } } = await getDictionary(lang);
    return login;
}

async function LoginPage() {
    const {  dictionary:
        { auth:
            { login:
                { title, email, password, rememberMe, forgotPassword,
                    google, phoneNumber, noAccount, createAccount },
            } } }
        = await getCurrentDictionary();
    return (
        <FormCard>
            <LoginForm>
                <FormTitle>{title}</FormTitle>
                <FieldGroup>
                    <Input name="email" type="email" placeholder={email} aria-label={email} required />
                    <PasswordInput name="password" placeholder={password} aria-label={password} required />
                </FieldGroup>
                <RememberRow>
                    <Checkbox label={rememberMe} />
                    <ForgotPassword>{forgotPassword}</ForgotPassword>
                </RememberRow>
            </LoginForm>
            <SocialRow>
                <GoogleButton label={google} />
                <TransparentButton className="gap-2">
                    <PhoneIcon className="text-2xl" />
                    {phoneNumber}
                </TransparentButton>
            </SocialRow>
            <FooterText>
                {noAccount}
                <Link href={`/sign-up`}>
                    <FooterLink>{createAccount}</FooterLink>
                </Link>
            </FooterText>
        </FormCard>
    );
}

export default LoginPage;
