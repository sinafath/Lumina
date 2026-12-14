import { ParagraphSmall } from "@/ui/components/Paragraphs";
import {
  Card,
  Date,
  Identity,
  Quote,
} from "@/ui/features/Comments/index";

type CommentProps = {
  firstName: string;
  lastName: string;
  quote: string;
  date: string;
};

function Comment({ firstName, lastName, quote, date }: CommentProps) {
  return (
    <Card className="lg:mx-0 lg:border-b-0 lg:border-s-0">
      <Identity>
        <ParagraphSmall>
          {[firstName, lastName].filter(Boolean).join(" ") || "Guest"}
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
