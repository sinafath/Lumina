import {
    FieldGroup,
    FooterLink,
    FooterText,
    ForgotPassword,
    FormCard,
    FormContent,
    FormTitle,
    RememberRow,
    SocialRow,
} from "@/ui/styles/auth/login";
import { Input } from "@/ui/components/Input";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import Checkbox from "@/ui/components/Checkbox/Checkbox";
import ArrowButton, { TransparentButton } from "@/ui/components/Buttons";

async function LoginPage() {
    const { dictionary:
        { auth:
            { login:
                { title, email, password, rememberMe, forgotPassword, signIn,
                    google, phoneNumber, noAccount, createAccount } } } }
        = await getCurrentDictionary();
    return (
        <FormCard>
            <FormContent>
                <FormTitle>{title}</FormTitle>
                <FieldGroup>
                    <Input placeholder={email} />
                    <Input placeholder={password} />
                </FieldGroup>
                <RememberRow>
                    <Checkbox label={rememberMe} />
                    <ForgotPassword>{forgotPassword}</ForgotPassword>
                </RememberRow>
                <ArrowButton fullWidth>
                    {signIn}
                </ArrowButton>
            </FormContent>
            <SocialRow>
                <TransparentButton>
                    {google}
                </TransparentButton>
                <TransparentButton>
                    {phoneNumber}
                </TransparentButton>
            </SocialRow>
            <FooterText>
                {noAccount}
                <FooterLink>{createAccount}</FooterLink>
            </FooterText>
        </FormCard>
    );
}

export default LoginPage;