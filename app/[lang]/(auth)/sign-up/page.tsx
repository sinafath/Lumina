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

async function SignupPage() {
    const { dictionary:
        { auth:
            { login:
                { title, email, password,
                    google, phoneNumber } } } }
        = await getCurrentDictionary();
    return (
        <FormCard>
            <FormContent>
                <FormTitle>{title}</FormTitle>
                <FieldGroup>
                    <div className="flex gap-2 w-full flex-col sm:flex-row">
                        <Input placeholder={"First Name"} />
                        <Input placeholder={"Last Name"} />
                    </div>
                    <Input placeholder={email} />
                    <div className="flex gap-2 w-full  flex-col sm:flex-row">
                        <Input placeholder={password} />
                        <Input placeholder={"Confirm Password"} />
                    </div>

                </FieldGroup>
                <RememberRow>
                    <Checkbox label={"I agree to the Terms of Service and Privacy Policy"} />
                </RememberRow>
                <ArrowButton fullWidth>
                    Create Account
                </ArrowButton>
            </FormContent>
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
                Already have an account?
                <FooterLink>Sign in</FooterLink>
            </FooterText>
        </FormCard>
    );
}

export default SignupPage;