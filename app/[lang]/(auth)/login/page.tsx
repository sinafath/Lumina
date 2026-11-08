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
import { GoogleIcon, PhoneIcon } from "@/ui/components/Icons";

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
                <TransparentButton className="gap-2">
                    <GoogleIcon className="text-2xl"  />
                    {google}
                </TransparentButton>
                <TransparentButton className="gap-2">
                    <PhoneIcon className="text-2xl" />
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