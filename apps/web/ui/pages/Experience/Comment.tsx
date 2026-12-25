import { ParagraphSmall } from "@/ui/components/Paragraphs";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";
import {
  Card,
  Date,
  Identity,
  Quote,
} from "@/web/ui/features/Comments/index";

type CommentProps = {
  firstName: string | null;
  lastName: string | null;
  quote: string | null;
  date: string;
};

async function Comment({ firstName, lastName, quote, date }: CommentProps) {
  const {
    dictionary: {
      experience: { guest },
    },
  } = await getCurrentDictionary();

  return (
    <Card className="lg:mx-0 lg:border-b-0 lg:border-s-0">
      <Identity>
        <ParagraphSmall>
          {[firstName, lastName].filter(Boolean).join(" ") || guest}
        </ParagraphSmall>
      </Identity>

      <div className="flex flex-col gap-1">
        <Quote>{quote}</Quote>
        <Date>{date}</Date>
      </div>
    </Card>
  );
}

export default Comment
