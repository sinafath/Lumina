import { ParagraphSmall } from "@/ui/components/Paragraphs";
import {
  Card,
  Date,
  Identity,
  Quote,
} from "@/ui/features/Comments/index";

type CommentProps = {
  name: string;
  quote: string;
  date: string;
};

function Comment({ name, quote, date }: CommentProps) {
  return (
    <Card>
      <Identity>
        <ParagraphSmall>{name}</ParagraphSmall>
      </Identity>

      <div className="flex flex-col gap-1">
        <Quote>{quote}</Quote>
        <Date>{date}</Date>
      </div>
    </Card>
  );
}

export default Comment
