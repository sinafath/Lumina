import {
    FieldGroup,
    FooterLink,
    FooterText,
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

async function ResetPasswordPage() {
    const { dictionary:
        { auth:
            { login:
                { email } } } }
        = await getCurrentDictionary();
    return (
        <FormCard>
            <FormContent>
                <FormTitle>Forgot your password?</FormTitle>
                <FieldGroup>
                    <Input placeholder={email} />
                </FieldGroup>
                <ArrowButton fullWidth>
                    Send Reset Link
                </ArrowButton>
            </FormContent>
            <SocialRow>
                <TransparentButton>
                    Back to Sign In
                </TransparentButton>
            </SocialRow>
            <FooterText>
                Didn’t receive it?
                <FooterLink>Resend</FooterLink>
            </FooterText>
        </FormCard>
    );
}

export default ResetPasswordPage;