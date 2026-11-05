import "./style.css";

export default function Layout({ children }: LayoutProps<"/[lang]">) {
  return (
    <>
     {children}
    </>
  );
}
