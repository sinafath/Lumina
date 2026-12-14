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
import Input from "@/ui/components/Input";
import { getCurrentDictionary, getDictionary, hasLocale } from "@/ui/lib/i18n/dictionaries";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Checkbox from "@/ui/components/Checkbox/Checkbox";
import { Button, TransparentButton } from "@/ui/components/Buttons";
import { GoogleIcon, PhoneIcon } from "@/ui/components/Icons";

export async function generateMetadata({ params }: PageProps<"/[lang]/reset-password">): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();
    const { metadata: { pages: { resetPassword } } } = await getDictionary(lang);
    return resetPassword;
}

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
                <Button hasArrowIcon fullWidth>
                    Send Reset Link
                </Button>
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