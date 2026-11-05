import Image from "next/image";
import {
    FieldGroup,
    FooterLink,
    FooterText,
    ForgotPassword,
    FormCard,
    FormContent,
    FormTitle,
    RememberRow,
    RememberText,
    SocialButton,
    SocialRow,
} from "@/ui/styles/auth/login";
import { Input } from "@/ui/components/Input";
import { getCurrentDictionary,Dictionary } from "@/ui/lib/i18n/dictionaries";
import Checkbox from "@/ui/components/Checkbox/Checkbox";
import ArrowButton from "@/ui/components/Buttons";

type sina<type> = Dictionary[`auth.error.${type}`]
async function LoginPage() {
    const { dictionary } = await getCurrentDictionary();
    const createLabel = (label:string) => dictionary[`auth.login.${label}`]
    const loginLabels =   ["title","email","password",
        "rememberMe","forgotPassword","signIn","google",
        "phoneNumber","noAccount","createAccount"].reduce((acc, 
            label) => {
        acc[label] = createLabel(label)
        return acc
    }, {} as Record<string, string>);
    const { title, email, password, rememberMe, forgotPassword, signIn,
        google, phoneNumber, noAccount, createAccount } = loginLabels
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
                <SocialButton>
                    <RememberText>{google}</RememberText>
                </SocialButton>
                <SocialButton>
                    <RememberText>{phoneNumber}</RememberText>
                </SocialButton>
            </SocialRow>
            <FooterText>
                {noAccount}
                <FooterLink>{createAccount}</FooterLink>
            </FooterText>
        </FormCard>
    );
}

export default LoginPage;