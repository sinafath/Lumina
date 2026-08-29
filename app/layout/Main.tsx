
type Main = {
    children: string;
};
export function Main({children}:Main) {
    return (
   <main className="flex min-h-screen w-full flex-col
            items-start gap-5 xl:gap-6 xl:py-[50px] xl:px-[90px] overflow-x-hidden px-4 py-6">
          {children}
        </main>
    );
}