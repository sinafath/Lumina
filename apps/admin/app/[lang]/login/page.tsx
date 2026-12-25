import {
    FieldGroup,
    ForgotPassword,
    FormCard,
    FormTitle,
    RememberRow,
    SocialRow,
} from "@/admin/ui/styles/Auth/login";
import PasswordInput from "@/admin/ui/features/Inputs/PasswordInput";
import { getCurrentDictionary, getDictionary, hasLocale } from "@/shared/i18n/dictionaries";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Checkbox from "@/ui/components/Checkbox/Checkbox";
import GoogleButton from "@/admin/ui/features/Buttons/GoogleButton";
import LoginForm from "@/admin/ui/features/Forms/LoginForm";
import Input from "@/ui/components/Input/Input";

export async function generateMetadata({ params }: PageProps<"/[lang]/login">): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();
    const { metadata: { pages: { login } } } = await getDictionary(lang);
    return login;
}

async function LoginPage() {
    const { dictionary:
        { auth:
            { login:
                { title, email, password, rememberMe, forgotPassword,
                    google},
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
            </SocialRow>
        </FormCard>
    );
}

export default LoginPage;
