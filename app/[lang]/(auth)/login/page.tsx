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
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import Checkbox from "@/ui/components/Checkbox/Checkbox";
import { TransparentButton } from "@/ui/components/Buttons";
import { GoogleIcon, PhoneIcon } from "@/ui/components/Icons";
import LoginForm from "@/ui/features/Forms/FormComponents/LoginForm";

async function LoginPage() {
    const { locale, dictionary:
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
                    <Input name="password" type="password" placeholder={password} aria-label={password} required />
                </FieldGroup>
                <RememberRow>
                    <Checkbox label={rememberMe} />
                    <ForgotPassword>{forgotPassword}</ForgotPassword>
                </RememberRow>
            </LoginForm>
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
                {noAccount}
                <Link href={`/${locale}/sign-up`}>
                    <FooterLink>{createAccount}</FooterLink>
                </Link>
            </FooterText>
        </FormCard>
    );
}

export default LoginPage;
