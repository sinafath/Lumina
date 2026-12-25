import { Button } from "@/ui/components/Base/button";
import { Popover, PopoverTrigger } from "@/ui/components/Base/popover";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";
import Link from "next/link";

async function HeaderMenu() {
  const {
    dictionary: { header },
  } = await getCurrentDictionary();
  return (
    <PopoverTrigger>
      <Button
        noStyle
        aria-label={header.openMenu}
        className="flex h-9 w-9 flex-col items-center justify-center cursor-pointer gap-1.5 text-gray-200"
      >
        {[1, 2, 3].map((id) => (
          <span key={id} className="h-0.5 w-6 bg-white" />
        ))}
      </Button>
      <Popover
        placement="bottom end"
        className="mt-5 w-[calc(100%-3.64rem)] md:w-40 md:mt-7 border border-gray-400 bg-gray-900 p-3"
      >
        <Link
          href="/observability"
          className="text-gray-200 cursor-pointer flex text-md"
        >
          Observability
        </Link>
        <Link
          href="/login"
          className="text-gray-200 cursor-pointer flex text-md"
        >
          Login
        </Link>
      </Popover>
    </PopoverTrigger>
  );
}

export default HeaderMenu;